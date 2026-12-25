## Samasya

**Do ulte money orders do locks ko kaise lein ki ek doosre ko hamesha ke liye na rokein?**

```text
Input       Output
3 3         75 75
100 50 10   75 75
1 2 30 5    -15 100
2 2 7 7     160
3 1 25 0
```

Pehli jodi mein office 1 se 30 jaate hain aur 5 aate hain, to wahan 75 dikhta hai, aur office 2 bhi 75. Office 2 ke andar wali jodi kuch nahi badalti. Office 3, 10 se shuru karke 25 bhejta hai aur -15 dikhata hai.

## Samasya samjho

- Har line do threads ko ek saath shuru karti hai, offices ulte order mein.
- `add` tabhi allowed hai jab thread ke paas dono office locks hon.

> **Note:** dono clerks kisi bhi order mein khatam ho sakte hain, par jo total wo chhodte hain wo same hai.

## Hal tak pahuncho

### Example 1: aamne saamne do clerks

Office A mein 40 hain aur office B mein 40. Clerk ek A se B ko 10 bhejta hai, clerk do B se A ko 4. Dono `sendMoney` call karte hain. Ek ko dono locks milte hain, wo dono balances badal kar chhod deta hai. Phir doosra wahi karta hai. A par 34 aur B par 46 bachte hain, pehle koi bhi gaya ho.

**Kyun ye example?** locks ulte order mein maange jaate hain, aur deadlock yahin paida hota hai.

### Brute force

Pehle `from.lock` lo, phir `to.lock`. Padhne mein theek hai, par clerk ek A pakad sakta hai jab clerk do B pakde hue hai. Dono ek doosre ka wait karte hain aur program hamesha ke liye atak jaata hai.

### Optimal

Deadlock ke liye waiting ka circle chahiye. `std::scoped_lock` kai mutexes aise leta hai ki ek ko pakde hue doosre busy wale par kabhi block nahi rehta: wo peeche hat kar phir koshish karta hai. Isliye circle ban hi nahi sakta, offices kisi bhi order mein likhe hon. Ek case bachta hai. Jab `from` aur `to` ek hi object hon, to ek mutex do baar likha jaata hai, jo `std::mutex` ke liye allowed nahi. Lock se pehle return karo.

## Code likho

Input padho, `sendMoney` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: ek office lock karke badalna, unlock karna, phir doosra; thodi der paisa kahin nahi hota aur padhne wala ye dekh sakta hai.

**Do locks ek saath chahiye? Dono ko ek `scoped_lock` mein likho, aur pakka karo ki wo do alag locks hain.**
