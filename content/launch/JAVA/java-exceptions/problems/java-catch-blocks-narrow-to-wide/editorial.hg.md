## Samasya

**Jab exceptions ke kuch parivaar doosron ke andar hon, to har ek ko apna reply kaise dein?**

```text
Input   Output
4       done 25
0 25    bad number
1 0     bad form
3 0     no such seat
5 0
```

Code 0 25 return karta hai, isliye reply `done 25` hai. Phir number error, ek argument error jo number wala nahi, aur array index error aate hain, har ek apne label ke saath.

## Samasya samjho

- Label ek class aur uski saari subclasses ka hota hai.
- Teen jodiyan parent aur child hain: number aur argument, array index aur index, missing file aur input/output.
- `IOException` checked hai, isliye use yahin handle karna padega.

> **Note:** office aisi subclasses throw karta hai jinke naam tumhe nahi bataye gaye.

## Hal tak pahuncho

### Example 1: band almaari

Office `LockedShelfException` throw karta hai, jo `FileNotFoundException` ka child hai. Java blocks ko upar se dekhta hai. Number, argument aur dono index blocks fit nahi hote. `FileNotFoundException` wala fit hota hai, kyunki throw hua object uski subclass ka hai. Reply `file missing` hai, aur neeche wala `IOException` block dekha hi nahi jaata.

**Kyun ye example?** do blocks fit ho sakte the, aur upar wala jeetta hai.

### Brute force

`Exception` catch karo aur ek ke baad ek `instanceof` poochho. Chhoti class pehle poochho to chalta hai, par order galat ho to compiler warn nahi karta.

### Optimal

Har row ke liye ek `catch` block likho. Java pehla aisa block leta hai jiski class throw hui class ya uska parent ho, isliye har child apne parent se upar hona chahiye. `RuntimeException` sabse aakhir mein rakho, kyunki wo likhe gaye saare unchecked ka parent hai. Alag blocks mein compiler madad karta hai: parent ke neeche likha child error hai.

## Code likho

Input padho, `serve` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: class ke naam compare karna, jisse har subclass chhoot jaati hai, ya `instanceof` chain mein parent ko pehle jaanchna, jisse child chhup jaata hai.

**Sabse chhoti class se sabse badi class ki taraf catch karo.**
