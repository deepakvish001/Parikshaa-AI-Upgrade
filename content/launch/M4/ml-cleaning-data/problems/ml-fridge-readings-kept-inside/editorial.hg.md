## Samasya

**`lo` se `hi` ki hadd ke bahar ki har reading ko paas wale kinaare par lao, aur dono tarah ke badlaav gino.**

```text
Input                       Output
2                           2 1
5 2.00 8.00                 2.00 4.00 8.00 8.00 2.00
1.50 4.00 9.20 8.00 -3.00   1 1
3 2.50 6.50                 2.50 4.00 6.50
1 4 7
```

1.5 aur -3 dono 2 se neeche hain, isliye do readings uthti hain. 9.2, 8 se upar hai, isliye ek neeche aati hai. Reading 8 kinaare par hai aur waisi hi rehti hai.

## Samasya samjho

- `lo` aur `hi` hadd ke andar hi gine jaate hain.
- Array ki lambai aur kram wahi rehta hai; koi reading phenki nahi jaati.
- Poore number wali readings ko bhi decimal wali hadd mil sakti hai.

> **Note:** Dono ginti array jitni hi zaroori hain. Din mein do badli readings sensor ka shor hain; do sau ka matlab hai ki hadd galat hai ya fridge sach mein garam hai.

## Hal tak pahuncho

### Example 1: ek garam dopahar

Readings 3, 7, 12, 1 aur hadd 2.5 se 7. Sirf 1, 2.5 se neeche hai, isliye ek uthti hai. Sirf 12, 7 se upar hai, isliye ek neeche aati hai. Naya array 3, 7, 7, 2.5 hai.

**Kyun ye example?** Isme ek reading kinaare par hai, aur poori readings ke saath decimal wali hadd hai: code inhi do jagah galat hota hai.

### Brute force

Har reading par jao aur do sawaal poochho. Ye 50,000 readings par ek hi chakkar hai, isliye theek hai; array wala roop yahi baat kam lines mein kehta hai.

### Optimal

Kuch badalne se pehle array ko `lo` aur `hi` se compare karo; dono True/False arrays ke sum hi ginti hain. Phir float roop banao aur use baandho: reading aur `lo` mein se bada lo, phir us se aur `hi` se chhota.

## Code likho

Input padho, `keep_inside` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Poore numbers wale array ki copy mein 2.5 likhna. NumPy array ka type nahi badalta aur chupchaap 2 rakh deta hai.

**Ginti purane array par karo, marammat naye float array par.**
