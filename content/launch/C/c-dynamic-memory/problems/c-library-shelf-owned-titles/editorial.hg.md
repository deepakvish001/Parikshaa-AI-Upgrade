## Samasya

**Kaunse functions titles ki shelf aur aisa backup rakhte hain jinme koi memory saanjhi nahi?**

```text
Input      Output
6          maps gita 4
1 gita     atlas atlas 4
1 atlas    held 0
4
2 0 maps
5 0
5 1
```

Copy ke baad chaar title blocks hain, har list ke do. Shelf par title 0 ka rename ek block ki jagah doosra laata hai, to backup mein `gita` hi rehta hai aur count 4.

## Samasya samjho

- `main` apna input buffer dobara use karta hai, to uska pointer rakhoge to baad mein badal jaayega.
- Har title block ka ek hi maalik hai aur wo ek hi baar free hota hai.
- Har copy par backup badla jaata hai, lamba nahi kiya jaata.

> **Note:** pointer list aur titles alag blocks hain; list free karne se titles free nahi hote.

## Hal tak pahuncho

### Example 1: backup ke baad rename

`pen` jodo: shelf ek block ki maalik hai. Copy karo: backup ke paas same letters wala doosra block hai. `ink` rename karo: naya block banao, shelf ka purana `pen` free karo. Backup ka `pen` waisa hi hai. Do title blocks pakde hain.

**Kyun ye example?** dikhta hai ki barabar text do blocks mein do maalikon ke saath reh sakta hai.

### Brute force

Har badlav ke baad har title dobara banana safe hai, par 60000 adds par arbon blocks bante hain.

### Optimal

Ek helper likho jo string ko naye block mein copy kare. Add aur rename use karte hain; remove ek title free karke aakhri pointer khali jagah mein laata hai, yaani bina copy ke ownership move hoti hai. Copy pehle purana backup free karta hai, phir har title ki nayi copy jodta hai.

## Code likho

Input padho, `shelf_copy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) plus the copies hai aur extra space O(n) hai.

Aam galti: rename ya remove par purana title free karna bhoolna, ya purane titles wale backup mein hi jodte jaana; held count pakad leta hai.

**Do maalik chahiye to text copy karo, sirf jagah badalni ho to pointer move karo.**
