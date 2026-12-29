## Samasya

**Prompts ke saare versions rakho, aur har jawab ke saath wo version jisne use banaya.**

```text
Input
1
[["save", "parking", "Parking is free."], ["go_live", "parking", 1], ["use", "a1", "parking"], ["source", "a1"], ["save", "parking", "Parking costs 50 rupees a car."], ["go_live", "parking", 2], ["use", "a2", "parking"], ["source", "a2"], ["answers", "parking", 1]]

Output
[1, "Parking is free.", {"name": "parking", "version": 1}, 2, "Parking costs 50 rupees a car.", {"name": "parking", "version": 2}, ["a1"]]
```

Har jawab wahi version rakhta hai jo uske bante waqt live tha. Isliye free parking ka waada sirf `a1` ne kiya.

## Samasya samjho

- Save karna aur live karna do alag kadam hain, aksar do alag logon ke.
- Wahi text dobara aaye to wo naya version nahi hai.
- Dobara bana jawab sirf apne aakhri banane wale ka hai.

> **Note:** Asli kaam mein har jawab ke saath model ka naam aur uski settings bhi rakhte hain; wo bhi badalti hain.

## Hal tak pahuncho

### Example 1: purane version par wapas jaana

Version 2 live hai aur `a1` banata hai. Shikayat aati hai, aur version 1 phir live ho jaata hai. Ab `a1` ke liye live version dekhoge to 1 milega aur galat text par ilzaam lagega. Us waqt likha hua note 2 kehta hai.

**Kyun ye example?** Ye dikhata hai ki live version beete kal ke sawaal ka jawab kyun nahi hai.

### Brute force

Saare kadmon ki diary rakho, aur har sawaal par use ant se jawab tak, aur phir usse pehle ki aakhri release tak padho. Sahi hai, par har sawaal diary dobara padhta hai.

### Optimal

Teen dicts: har naam ke texts kram se, har naam ka live number, aur har jawab ke liye naam aur number ki jodi. `use` jodi likhta hai, `source` use padhta hai, `answers` jodiyon mein dhoondhta hai.

## Code likho

Ek `PromptBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for most steps, O(a) for answers hai aur extra space O(s) hai.

Aam galti: Har save ko naya number dena. Teen logon ne wahi text save kiya to uske jawab teen numbers ke neeche pade hain, aur galat waadon ka sirf ek tihaai milta hai.

**Jab ho tabhi likh lo; baad mein nikala nahi ja sakta.**
