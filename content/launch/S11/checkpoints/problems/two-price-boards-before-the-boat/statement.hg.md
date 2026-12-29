Do dock boards zyada se zyada ek baar badalne ke baad, tumhe pakka milne wala sabse bada bhaav batao.

- Boat delta ke point `1` se chalti hai. Channels tree banate hain: point `i` (`i ≥ 2`) par `parent[i]` se aate hain, `parent[i] < i`.
- Jis point se aage channel nahi, wo **dock** hai, board par bhaav likha hai.
- Baaki har point fork hai jahan koi agla channel chunta hai: `S` matlab **tum** (ooncha bhaav chahiye), `H` matlab harbour master (kam chahta hai). `who[i]` `S`, `H`, ya dock ke liye `M` hai.
- **Boat chalne se pehle** do docks ke boards badal sakte ho, **zyada se zyada ek baar**. Master uske baad ke boards dekhta hai.
- Dono ko poora delta pata hai aur dono sabse achha chunte hain.

Function `bestPrice(n, parent, who, price)` likho (Python aur C me: `best_price`). Arrays index `1` se use hote hain. **Wo bhaav return karo.**
