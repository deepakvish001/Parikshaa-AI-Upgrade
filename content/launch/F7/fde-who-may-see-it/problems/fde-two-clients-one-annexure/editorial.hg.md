## Samasya

**Raat ke sawaalon ko kam packs mein daalo, par do clients ke kaagaz kabhi saath mat rakho.**

```text
Input
1
{"limit": 1200, "files": [{"client": "sugar mill", "name": "lease.pdf", "words": 300}, {"client": "hotel", "name": "bank.pdf", "words": 500}, {"client": null, "name": "court-rules.pdf", "words": 200}], "questions": [{"client": "sugar mill", "id": 1, "files": ["lease.pdf", "court-rules.pdf"]}, {"client": "hotel", "id": 1, "files": ["bank.pdf"]}, {"client": "hotel", "id": 2, "files": ["court-rules.pdf", "will.pdf"]}]}

Output
{"packs": [{"client": "sugar mill", "files": ["court-rules.pdf", "lease.pdf"], "questions": [1], "words": 500}, {"client": "hotel", "files": ["bank.pdf"], "questions": [1], "words": 500}], "refused": [{"client": "hotel", "id": 2, "why": "not found"}]}
```

Mill ke pack mein uski lease aur firm ke court rules hain, 500 words. Hotel ke pack mein bhi 500 words hain. Hotel ka question 2 aisi file maangta hai jo dono mein se kisi shelf par nahi.

## Samasya samjho

- File maalik aur naam, dono se milkar pehchaani jaati hai.
- Sirf firm ke apne kaagaz kai packs mein aa sakte hain.
- Mana karte waqt us se zyada mat batao jitna client jaan sakta hai.

> **Note:** Ek client ke pack mein us client ke alag-alag log phir bhi mil sakte hain. Unke rights alag hon to seema wahan kheenchni hogi.

## Hal tak pahuncho

### Example 1: do dukaanein jo apni stock sheets ek hi accountant ko bhejti hain

Limit 10. Dukaan A ko `stock` (6 words) chahiye, dukaan B ko `stock` (4 words), phir A ko `stock` aur `price` (3 words). A ka pack 6 se 9 hota hai, kyunki `stock` pehle se hai. B ka apna pack 4 ka hai.

**Kyun ye example?** Dono jaal yahan milte hain: ek naam ke do maalik, aur ek file jo do baar chahiye.

### Brute force

Raat ka kaam ek-ek client ke liye karo, sirf uski aur firm ki shelf ke saath, phir saare packs ko unhe shuru karne wale sawaal se sort karo. Clients mil nahi sakte, par poori list har client ke liye ek baar padhi jaati hai.

### Optimal

Lambai ko maalik aur naam ke neeche rakho. Har sawaal ke liye pehle client ki shelf dekho, phir firm ki. Jo nahi mila ya bahut lamba hai use mana karo. Zaroori files ko client ke sabse naye pack ki files se jodo; jod limit ke andar rahe to usi mein daalo, warna naya pack shuru karo.

## Code likho

Input padho, `pack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(files + all names in the questions) per case hai aur extra space O(files + questions) hai.

Aam galti: Galat jagah sach bolna. "Tum ye file nahi dekh sakte" trust ko bata deta hai ki kisi aur client ne `annexure-1.pdf` bheji hai.

**Customer har key mein aur har batch ke charon taraf hona chahiye.**
