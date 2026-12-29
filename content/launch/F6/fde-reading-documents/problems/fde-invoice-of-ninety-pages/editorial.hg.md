## Samasya

**Aisa document padho jo ek call ke liye bahut lamba hai, aur parts ko aise jodo ki har entry theek ek baar ho.**

```text
Input
1
{"size": 10, "lines": ["Luma Lighting Co.", "* Hose, blue", "  two metres", "-- page 2 --", "  pieces 8", "* Tape"]}

Output
{"calls": [[0, 10]], "entries": [{"first": 1, "goods": "Hose, blue two metres", "last": 4, "pieces": 8}, {"first": 5, "goods": "Tape", "last": 5, "pieces": null}]}
```

Yahan ek call kaafi hai. Hose ke beech ka page number kuch nahi bigaadta: `first` 1 hai aur `last` 4.

## Samasya samjho

- Part ka `first` plus `start` document ki line hai.
- Jo part end tak pahunche usme koi shaq wali entry nahi.
- Alag lines par ek jaise dabbe alag entries hain.

> **Note:** Kai programs iski jagah fixed overlap rakhte hain. Wo tab tak chalta hai jab tak koi entry overlap se lambi na ho, aur phir bina bataye fail hota hai.

## Hal tak pahuncho

### Example 1: ek hi entry wala part

Size 4 hai aur part line 10 se chhah lines wali entry se shuru hota hai. Model ek entry deta hai, first 0. Uski pehli line par jaane se wahi call hamesha chalti rahegi. Isliye line 10 se 8 lines padhi jaati hain. Ab doosri entry line 16 par shuru hoti hai, pehli poori hai, aur agla part 16 se 4 lines ka hai.

**Kyun ye example?** Isme dikhta hai ki dugna karna kyun zaroori hai: uske bina loop wahin khada rehta hai.

### Brute force

Poora text ek saath padho aur calls entries ki pehli lines se nikalo. Isse sahi jawab pata chalta hai, par asli model ye nahi kar sakta, aur customer ki pareshaani yahi hai.

### Optimal

`start` aur `count` rakho. Har call ke baad teen sawaal poocho: ye end hai, koi entry hai, aakhri wali 0 par shuru hoti hai? Jawab batate hain kya rakhna hai, kahan se aage badhna hai, aur kitni lines ke saath. Entry rakhte waqt line numbers mein `start` jodo.

## Code likho

Input padho, `read_long` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(l) lines read per case, up to a small factor for repeated ones hai aur extra space O(e) hai.

Aam galti: Do baar aayi entries hatane ke liye ek jaisi dikhne wali entries hata dena. Double kaatne se bana tha, aur us ke saath supplier ke asli repeat bhi chale jaate hain.

**Part ki har cheez par bharosa karo, uske kinaare ko chhod kar.**
