## Samasya

**10^9 tak links ki chain par block palatna aur khiskana follow karo, aur batao ki kisi place par kaunsa link hai aur koi link kahan hai.**

```text
Input     Output
10 5      6
1 3 6     7
3 3       4
2 2 4 7
4 2
3 2
```

Pehla order places 3 se 6 palatta hai. Teesra order teen links ko chaar dusre links ke peeche le jaata hai.

## Samasya samjho

- Hissa places se diya jaata hai, link number se nahi.
- `k` poori bani hui chain me place ginta hai.
- Type `4` link ke number ke baare me poochhta hai.

> **Note:** Palte hue tukde me number neeche ki taraf chalte hain, to kaat-te waqt direction ka dhyan rakho.

## Hal tak pahuncho

### Example 1: chhe links ki chain

`1 2 3 4 5 6` me places 2 se 5 palatne par `1 5 4 3 2 6` banti hai. Link 4 ab place 3 par hai.

**Kyun ye example?** Palta hua hissa ek hi tukda hai jo neeche ki taraf chalta hai.

### Brute force

Tukdon ko seedhi list me rakho aur har order par use padho. List orders ke saath badhti hai, to kul time unki ginti ke square se badhta hai.

### Optimal

Chain sirf hisson ke siron par kat-ti hai, to lagataar numbers ke tukde rakho, har ek ka start, length aur direction. Tukdon ko place ke order me treap me rakho, subtree size aur lazy turn mark ke saath. Tukde ke andar girne wala split use do tukde bana deta hai. Palatna beech wale tree par mark lagata hai, aur khiskana split aur join hai. Type `4` ke saare numbers pehle se pata hain, to har ek ko shuru me hi alag tukda do. Uska place nikaalne ke liye root tak chadho, marks upar se neeche push karo, aur left wale sizes jodo.

## Code likho

Input padho, `chainAnswers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:goldsmith-long-chain-links-pla-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: upar ke ruke hue turn marks lagaye bina node ka place padhna.

**Jo saath rehta hai use compress karo, aur ulta sawaal ho to parent links rakho.**
