## Samasya

**Plan ko aise lagao ki jo wapas nahi ho sakta wo tabhi ho jab aur kuch karne ko na bacha ho.**

```text
Input
2
[{"name": "count_chairs", "undo": "forget_count", "needs": []}, {"name": "book_van", "undo": "cancel_van", "needs": ["count_chairs"]}, {"name": "pay_deposit", "undo": null, "needs": ["count_chairs", "book_van"]}]
[{"name": "book_van", "undo": "cancel_van", "needs": ["book_lift"]}, {"name": "book_lift", "undo": "cancel_lift", "needs": []}]

Output
{"order": ["count_chairs", "book_van", "pay_deposit"], "stuck": [], "watch": []}
{"order": ["book_lift", "book_van"], "stuck": [], "watch": []}
```

Case 1 mein payment waise bhi aakhri step hai, isliye `watch` khaali hai. Sample 2 mein model ne use doosra likha. Wahan wo van ke peeche jaata hai, kyunki van mana ho sakti hai aur diya hua paisa shayad wapas na aaye.

## Samasya samjho

- `needs` pakke hain. Naye kram ko unhe maanna hi hai.
- Har chunaav ke baad ready steps naye sire se dekhne hote hain.
- Achhe plan mein `watch` chhota hota hai. Lambi list kehti hai ki customer se process par baat karo.

> **Note:** Plan model se aata hai, isliye use kisi bhi input ki tarah check karo: chakkar aur anjaan naam use pehli call se pehle hi rok dete hain.

## Hal tak pahuncho

### Example 1: ek bed jo badla ja raha hai

Ready hain "purana bed kabaad mein do" (undo nahi) aur "naya bed hold karo". Hold pehle jaata hai. Usse "van book karo" ready hota hai, jiska undo hai, isliye wo agla hai. Tab jaakar purana bed kabaad mein jaata hai.

**Kyun ye example?** Van shuru mein ready nahi thi, phir bhi wo us step se pehle jaati hai jo ready tha.

### Brute force

Wo steps nikalo jo kabhi nahi chal sakte. Baaki ke liye har chunaav se pehle ready steps ko "undo nahi hai" aur jagah se sort karo. Ye sahi hai, par sorting baar baar hoti hai.

### Optimal

Loop: ready steps jama karo, undo wala pehla lo, warna bina undo wala pehla. Bina undo wale pehle step ki jagah yaad rakho: uske peeche sab kuch `watch` hai. Steps bache hon aur kuch ready na ho, to wahi `stuck` hain.

## Code likho

Input padho, `safe_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s²) per case hai aur extra space O(s) hai.

Aam galti: Plan ko rounds mein lagana. Tab payment round 1 ka aakhri step hai, par jo van round 2 mein ready hoti hai wo uske baad aati hai.

**Pehle wo sab jo fail hokar wapas liya ja sakta hai, phir wo step jo nahi liya ja sakta.**
