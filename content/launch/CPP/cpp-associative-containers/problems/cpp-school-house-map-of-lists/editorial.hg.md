## Samasya

**Har naam ke neeche ek badhti ghatti list kaise rakhein, aur naam alphabetical order mein?**

```text
Input      Output
5          12 3
1 red 12   blue:1 red:2
1 blue 7   done
1 red 3
2 red
4
```

Roll 12 red mein roll 3 se pehle aaya, isliye red `12 3` padhta hai. Board naamon ko order mein chalta hai: blue ek student ke saath, phir red do ke saath.

## Samasya samjho

- Rolls join karne ke order mein likhe jaate hain, sort nahi hote.
- Bina student wala house board par nahi aana chahiye, chahe wo kaise bhi khaali hua ho.

> **Note:** house ke baare mein poochhna sirf dekhna hai, usse kuch nahi banta.

## Hal tak pahuncho

### Example 1: gayab hota house

`tiger` mein roll 4, phir roll 8 join karo. Map mein `tiger` ke saath list 4, 8 hai. Ek leave 8 ko hatata hai, jo sabse naya hai. Doosra leave 4 ko hatata hai; ab list khaali hai, to `tiger` entry erase ho jaati hai. `lion` ke baare mein sawal `find` se hota hai, kuch nahi milta aur khaali vector aata hai, isliye board `none` print karta hai.

**Kyun ye example?** dono traps aate hain: khaali hui list aur sirf poochha gaya naam.

### Brute force

Har join ko ek lambi list mein record ki tarah rakho. Har sawal par saare records dekho aur us house wale chuno. Hatane ke liye us naam ka aakhri record dhoondho. Sahi hai, par har sawal sab kuch padhta hai, aur board ko aur zyada kaam chahiye.

### Optimal

`map<string, vector<int>>` use karo. Join hai `lists[house].push_back(roll)`, yahan `[]` ka nayi list banana hi chahiye. Padhne ke liye `find`, kyunki ye functions `const` hain aur key add nahi kar sakte. Leave `pop_back` karta hai, phir vector khaali ho to entry erase karta hai. `map` apni keys sorted order mein chalta hai, isliye board ko sort nahi karna padta.

## Code likho

Ek `Houses` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * (log h + k)) hai aur extra space O(n) hai.

Aam galti: house dhoondhne ke liye `[]` use karna, jo khaali house bana deta hai, ya aakhri student ke jaane par house erase karna bhool jaana.

**Map of vectors items ko group kar deta hai, par khaali group tumhe khud saaf karne hain.**
