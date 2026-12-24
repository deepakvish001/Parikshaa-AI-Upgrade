## Samasya

**Titles ki sabse lambi ladder ka size aur uska aakhri title batao.**

```text
Input          Output
5              3 subheadclerk
subheadclerk
head
sub
headboy
subhead
```

`subheadclerk` ki shuruaatein `sub` aur `subhead` hain, to uski ladder me 3 titles hain. Koi aur title isse aage nahi.

## Samasya samjho

- Ladder ka step ek letter bhi jod sakta hai aur kai bhi.
- Sirf title ki shuruaat gini jaati hai, beech ya aakhir ka hissa nahi.
- Jawab ke do hisse hain: ginti aur aakhri title.

> **Note:** Kisi title ki saari shuruaati titles ek doosre ki bhi shuruaat hain, isliye milkar wo hamesha ladder banati hain.

## Hal tak pahuncho

### Example 1: bade jump wali ladder

`ad`, `admin`, `a` aur `adx` lo. `admin` ke raaste par `a`, `ad` aur `admin` ke end marks hain, to 3. `adx` ke raaste par bhi 3. Dictionary me `admin` pehle hai, to jawab `3 admin`.

**Kyun ye example?** Teen letters ka jump aur ek barabari, dono isi chhoti list me hain.

### Brute force

Har title ke liye saare titles check karo ki kaunse uski shuruaat hain. Ye 90 crore checks hain, bahut slow.

### Optimal

Saare titles trie me daalo aur jahan khatam hon wahan mark karo. Har title par dobara chalo aur har end mark par 1 jodo, apna bhi. Sabse bade number wala title rakho, barabari me dictionary me pehle wala.

## Code likho

Input padho, `longestLadder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:office-title-longest-rank-ladd-run]]

Time complexity O(total letters) hai aur extra space O(total letters) hai.

Aam galti: har step me sirf ek letter jodne ki shart lagana. Ladder jump kar sakti hai, to bina mark wale node par chain reset nahi karni.

**Shuruaaton ki sabse lambi chain sabse zyada end marks wala raasta hai.**
