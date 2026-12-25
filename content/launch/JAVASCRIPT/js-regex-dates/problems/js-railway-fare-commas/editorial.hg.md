## Samasya

**`Rs ` ke baad wali amounts mein Indian commas kaise lagayein aur baaki numbers ko na chhuein?**

```text
Input                                  Output
2                                      Train 12951 earned Rs 1,23,45,678 today
Train 12951 earned Rs 12345678 today   Rs 500 and Rs 1,000.2500
Rs 500 and Rs 1000.2500
```

Train number se pehle `Rs ` nahi hai, isliye wo amount nahi. Lambi amount mein ant mein teen ka ek group aur usse pehle do do ke groups bante hain. Doosri line mein sirf point se pehle wala hissa amount hai.

## Samasya samjho

- Marker theek `Rs ` hai, ek space ke saath.
- Amounts text hi rehti hain; number mein convert nahi karna.

> **Note:** 30 digits tak `Number` ki exact limit se bahut zyada hai.

## Hal tak pahuncho

### Example 1: saat digits

`4567890` lo. Comma wahan lagta hai jahan right wale digits kuch pairs aur phir teen hon. `45` ke baad bacha `67890` hai, ek pair aur teen, to wahan comma. `4567` ke baad bacha `890` hai, teen, to wahan bhi comma. Jawab `45,67,890`.

**Kyun ye example?** saat digits dono tarah ke groups dikhate hain.

### Brute force

Aakhri teen digits lo, phir bache hue se do do kaato, aur commas se jodo. Sahi aur chhota hai, par jodne mein dhyaan chahiye.

### Optimal

Lookbehind `(?<=Rs )` marker ko match mein liye bina uske baad wale digit runs chunta hai. Har run par doosra `replace` `(?=(?:\d\d)*\d{3}$)` use karta hai: ye khaali position match karta hai jab run ka bacha hissa pairs plus teen ho. `\B` pehle digit se pehle wali jagah ko mana karta hai. Kuch consume nahi hota, isliye commas sirf ghuste hain.

## Code likho

Input padho, `addCommas` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length * amount length) hai aur extra space O(total length) hai.

Aam galti: `(\d{3})+` likhna, jo western `4,567,890` deta hai.

**Lookahead aage dekhta hai aur kuch leta nahi.**
