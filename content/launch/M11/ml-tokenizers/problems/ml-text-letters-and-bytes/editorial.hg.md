## Samasya

**Characters ke numbers ki list ko un bytes mein badlo jo model padhta hai, aur batao har character kitni bytes leta hai.**

```text
Input         Output
2             3 6
3             1 2 3
65 233 2325   65 195 169 224 164 149
2             2 4
2361 33       3 1
              224 164 185 33
```

65, 128 se neeche hai aur waisa hi rehta hai, 233 toot kar 195 aur 169 banta hai, aur 2325 se 224, 164 aur 149: 3 characters ke liye 6 bytes.

## Samasya samjho

- `sizes` mein har character ka ek number hai; `ids` bytes ki ek lambi row hai.
- Character ki pehli byte batati hai ki uski kul kitni bytes hain.
- Hindi ki matra apne aap mein ek character hai, apni teen bytes ke saath.

> **Note:** Isi wajah se characters ki ginti aur bytes ki ginti alag hoti hai, aur wahi message doosri script mein model ke liye teen guna lamba ho sakta hai.

## Hal tak pahuncho

### Example 1: number 2309

2309, 2048 aur 65535 ke beech hai, to teen bytes. 2309 = 36 · 64 + 5, isliye aakhri group 5 aur aakhri byte 133. Phir 36 = 0 · 64 + 36, isliye beech ki byte 164. Bacha 0, to pehli byte 224. Bytes hain 224, 164, 133.

**Kyun ye example?** Yahan pehla group 0 hai, phir bhi uski byte likhni padti hai.

### Brute force

Ek ek letter lo aur `encode` se bytes banwao. Ye sahi aur linear hai, par har character Python loop se guzarta hai.

### Optimal

Poore array par teen comparisons se sizes milte hain. (n, 4) shape ki table mein har jagah ki byte rakho: jitni bytes abhi peeche hain, utni baar number ko 6 bits daayein khiskao, 6 bits rakho, 128 jodo. Pehle column ko apna marker milta hai. Phir mask kaam wali jagah row ke kram mein padhta hai, aur wahi text ka kram hai.

## Code likho

Input padho, `letter_bytes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Border ko ek kadam idhar udhar rakh dena. 127 ek byte wala aakhri number hai, 128 ko do bytes lagti hain.

**Number kitna bada hai isse bytes ki ginti tay hoti hai, aur bits unhe daayein se bharte hain.**
