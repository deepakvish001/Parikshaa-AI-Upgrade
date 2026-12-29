## Samasya

**Har baar darwaza khulna ek hi baar gino, aur kam se kam message IDs yaad rakho.**

```text
Input
1
{"keep": 10, "messages": [[100, 100, "a7"], [103, 100, "a7"], [105, 105, "a8"], [112, 111, "a9"]]}

Output
{"held": [1, 1, 2, 2], "words": ["counted", "repeat", "counted", "counted"]}
```

`keep` 10 hai, to 103 par a7 ka dobara aana pehchana jaata hai. 112 par a7 itna purana hai ki liya hi nahi jaayega, isliye uski ID ab nahi chahiye, aur do IDs bachti hain.

## Samasya samjho

- Bhoolna sirf isliye safe hai kyunki purane messages lene se mana kiya jaata hai. Dono rules saath chalte hain.
- Umar `made` se naapi jaati hai, yaani darwaza khulne ke time se, pahunchne ke time se nahi.
- Theek `keep` minute pehle bana message abhi bhi liya jaata hai, isliye uski ID abhi honi chahiye.

> **Note:** `keep` ko box banane wale ke saath tay karo: box jitni der tak koshish karta hai, ye usse lamba ho. Old kahe gaye messages gadbad ka achha ishaara hain, isliye unhe kisi insaan ko do, phenko mat.

## Hal tak pahuncho

### Example 1: shaadi ke hall ka gate

Keep 5. Mehmaan ki parchi 20 par bani aur 20 par gini gayi. 25 par wahi parchi phir aati hai: 20, 20 se chhota nahi, isliye wo pehchani jaati hai, repeat hai. 26 par wo old hoti, aur uska number mitaya ja sakta hai.

**Kyun ye example?** Isme wo aakhri minute dikhta hai jab yaad ki zaroorat hai, aur wo pehla jab nahi hai.

### Brute force

Har message ke liye pehle ke saare messages dekho. Shabd sahi aate hain, par device sab kuch rakhta hai, aur isi se to uski memory bhari thi.

### Optimal

"Kya ye jaana hua hai?" ke liye dict rakho, aur "kaun ja sakta hai?" ke liye `made` ke kram ka heap. Har call mein pehle dono se wo hatao jo old ho gaya. Phir teeno rules lagao. Har ID ek baar andar aati hai aur ek baar baahar jaati hai.

## Code likho

Ek `Openings` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case hai aur extra space O(k) for the k messages that are still young hai.

Aam galti: Pahunchne ke kram ki seedhi queue rakhna. Late aaya message apne se naye ke peeche baitha rehta hai aur zyada der tak pada rehta hai.

**Purane ko lene se mana karo, tabhi purane ko bhool sakte ho.**
