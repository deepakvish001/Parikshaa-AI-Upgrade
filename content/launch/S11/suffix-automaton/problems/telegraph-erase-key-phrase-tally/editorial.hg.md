## Samasya

**Har key press ke baad abhi ke message ke alag non-empty substrings gino.**

```text
Input   Output
ab<a    1
        3
        1
        2
```

Message "a", "ab", "a", "aa" banta hai, jinme 1, 3, 1 aur 2 alag phrases hain.

## Samasya samjho

- Letter end me judta hai, aur `<` aakhri letter hatata hai.
- Ginti abhi ke message ki hai, ab tak type hui har cheez ki nahi.
- Khaali message par `<` kuch nahi badalta.

> **Note:** Saari keys shuru se pehle pata hain, isliye har aane wale message ki structure pehle hi bana sakte hain.

## Hal tak pahuncho

### Example 1: do branches jinke ant milte hain

"ba" type karo: phrases "b", "a", "ba", yaani 3. "a" mitao aur "b" type karo: message "bb" hai jiske phrases "b" aur "bb" hain, yaani 2. "ba" aur "bb" messages ke tree me "b" ke do bachche hain.

**Kyun ye example?** Isse dikhta hai ki erase purane node par lautata hai, aur naya letter nayi branch bana sakta hai.

### Brute force

Har key ke baad saare substrings set me daalo. Ye lagbhag n^3 kaam hai, aur har key par ek linear scan bhi 70000 ka square hai.

### Optimal

Messages ek trie banate hain. Us trie par ek suffix automaton banao, parent pehle. Message ka phrase uske kisi prefix ka suffix hota hai. To jawab suffix link tree me root se abhi ke saare prefixes ki states tak ke paths ke union ki kul length hai. Un states ko DFS order me sorted rakho. Nayi state x, len(x) minus len(lca(left, x)) aur len(lca(x, right)) me se bada jodti hai. Erase aakhri state hatata hai aur purani ginti wapas laata hai.

## Code likho

Input padho, `countPhrases` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:telegraph-erase-key-phrase-tal-run]]

Time complexity O(n · 26 + n log n) hai aur extra space O(n · 26) hai.

Aam galti: keys chalte waqt automaton dobara banana ya undo karna. Ek mehenga step baar-baar erase aur type ho sakta hai.

**Jab string sirf end par badhe aur ghate, to trie socho aur offline suljhao.**
