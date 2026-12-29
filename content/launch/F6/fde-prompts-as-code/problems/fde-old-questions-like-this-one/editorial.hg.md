## Samasya

**`k` tak aise purane sawaal chuno jo guest ke sawaal jaise hon aur ek doosre jaise na hon.**

```text
Input
1
{"question": "Is the lift big for a wheelchair?", "library": [{"id": 1, "day": 5, "kind": "access", "text": "Is a wheelchair in the hall?"}, {"id": 2, "day": 3, "kind": "food", "text": "Do you do live sweets?"}, {"id": 3, "day": 9, "kind": "access", "text": "Is the lift big?"}, {"id": 4, "day": 2, "kind": "access", "text": "Big hall, is it there for the band, the dj and 40 cars?"}], "k": 2, "per_kind": 5}

Output
[1, 3]
```

Number 3 mein teen mein se do shabd hain, number 1 mein chaar mein se ek, aur lambe number 4 mein das mein se ek.

## Samasya samjho

- Samaanta dono texts ke saare shabdon se bhaag deti hai, isliye lambai ka nuksaan hota hai.
- Dohraav shabdon ke set se dekha jaata hai, text se nahi.
- Chhode hue sawaal na jagah lete hain, na apne kind ki ginti.

> **Note:** Aage samaanta embeddings se bhi naap sakte ho. Teen sawaalon wali ye chaal wahi rehti hai.

## Hal tak pahuncho

### Example 1: ek refund, teen awaazein

Teen guests ne refund unhi shabdon mein poocha, aur ek ne GST. `k` 2 hai to sorted list pehle kaatne par do refund milte hain, aur safai ke baad ek hi example bachta hai. Chalne wala tareeka sabse naya refund leta hai, baaki do chhodta hai aur GST tak pahunchta hai.

**Kyun ye example?** Ye dikhata hai ki dohraav raste mein chhodna hai, kaatne ke baad nahi.

### Brute force

Har jagah ke liye poori library dekho aur jo ab bhi chal sakta hai unme se sabse achha nikaalo. Das jagah aur 300 sawaalon par theek hai, par wahi samaanta baar baar nikalti hai.

### Optimal

Har purane sawaal ke words aur samaanta ek baar nikalo. Samaanta ghat-te kram, phir day ghat-te kram, phir id se sort karo. Liye hue sets ki list aur har kind ki ginti ke saath `k` hone tak neeche chalo. Ulta karke lautao.

## Code likho

Input padho, `pick` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case hai aur extra space O(n) hai.

Aam galti: Common shabdon ki ginti se rank karna. Tab sabse lamba purana mail har guest ke saamne jeet jaata hai, wo kuch bhi pooche.

**Achhe examples sawaal ke paas hote hain aur ek doosre se door.**
