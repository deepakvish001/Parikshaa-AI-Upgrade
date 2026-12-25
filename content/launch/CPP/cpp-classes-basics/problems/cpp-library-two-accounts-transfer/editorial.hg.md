## Samasya

**Ek card doosre ko credits kaise de ki koi rule kabhi na toote?**

```text
Input       Output
3 3         NO 100 450
100 450 0   OK 40 60
1 2 60      NO 60 60
1 3 60      40 450 60
3 3 10
```

Card 2 mein 450 hain, to 60 aur se 510 ho jaata, isliye request refuse hoti hai. Wahi 60 card 3 mein aa jaate hain. Aakhri request mein ek hi card do baar hai, isliye wo bhi refuse.

## Samasya samjho

- Refuse hui request kisi card ko nahi badalti.
- Aakhri line dikhati hai ki credits na bante hain na gum hote hain: total wahi rehta hai.

> **Note:** dono cards ek hi class ke objects hain, isliye `give` `other.credits` padh aur badal sakta hai.

## Hal tak pahuncho

### Example 1: bhara hua receiver

Card A mein 200 aur card B mein 480 lo. A, B ko 30 deta hai. Card alag hai, 30 positive hai aur A ke paas kaafi hai, par 480 aur 30 milkar 500 paar karte hain, to jawab `NO` aur dono waise hi. Phir A 20 deta hai: har check pass, A 180 ho jaata hai aur B 500.

**Kyun ye example?** sender ke paas bahut ho tab bhi receiver ki limit maayne rakhti hai.

### Brute force

Balances ka seedha array rakho aur jahan bhi balance badle wahan checks likho. Cost wahi hai, par program ka koi aur hissa check chhod sakta hai, use kuch nahi rokta.

### Optimal

Number ko private rakho. `give` mein pehle har refuse ki wajah par `false` return karo: wahi card, amount positive nahi, yahan kam, ya wahan zyada. Saare checks pass hone ke baad hi is card se ghatao aur `other` mein jodo. `other` ko `Card&` lo, taaki asli card badle.

## Code likho

Ek `Card` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: pehle ghata dena aur phir receiver full hone par `false` return karna, jisse credits gayab ho jaate hain.

**Pehle sab check karo, phir sab badlo.**
