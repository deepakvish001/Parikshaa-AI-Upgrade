## Samasya

**Label wali lines se har bhasha ke padosi symbol jode seekho aur har bina label line ko sabse achhe smoothed log score wali bhasha do.**

```text
Input        Output
1            0 1 0
2 4 3
0 ab ab ab
0 ba ab
1 xy yx xy
1 yx yx
ab ba
yx
ba ab ab
```

Sample 1 mein "ab ba" a ke baad b aur b ke baad space jaise jode use karti hai jo bhasha 0 mein bahut baar hain aur bhasha 1 mein kabhi nahi, isliye 0 ka score kaafi zyada hai; "yx" isi tarah 1 ko jaati hai.

## Samasya samjho

- 27 symbols, aur har line se pehle start mark: har bhasha ke 28 rows, 27 columns.
- 85 percent key se milne par jawab maana jaata hai, isliye mushkil lines par chhote farq chalte hain.
- Barabari sabse chhote label ko jaati hai.

> **Note:** Asli pipelines web text ko bhasha ke hisaab se isi tarah ke model se baantti hain, aksar lambe symbol groups aur upar ek seekhe classifier ke saath, kyonki ye tez hai aur lagbhag data nahi maangta.

## Hal tak pahuncho

### Example 1: do chhoti bhashayein

Bhasha 0 "aab" par, bhasha 1 "bba" par train hai, ek ek line. Line "ab" ke liye: 0 mein start ke baad a 1 mein 1 baar dikha, 2/28, aur a ke baad b 2 mein 1 baar, 2/29. 1 mein start ke baad a kabhi nahi, 1/28, aur a ke baad b kabhi nahi, row 0 ki, 1/27. Bhasha 0 jeetti hai.

**Kyun ye example?** Ye dikhata hai ki smoothing "kabhi nahi dikha" ko zero nahi, ek chhota number banati hai.

### Brute force

Har test line, bhasha aur symbol par loop karke logs jodo; lagbhag 6000 lines guna 6 bhasha guna 300 symbols, kareeb 1 crore steps, plain Python mein dheema.

### Optimal

Har symbol ko number mein badlo, saari lines ke (pichhla, abhi wala) jode ek saath arrays mein banao, unhe ek add.at se gino, counts ko log probabilities ki table banao, aur har bhasha ke liye saare test jodon ki values ek saath utha kar bincount se har line ka jod lo. Prior line shares ka log hai.

## Code likho

Input padho, `label_lines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L · total characters) hai aur extra space O(L · 28 · 27 + total characters) hai.

Aam galti: Probabilities ko guna karna: 300 symbols ki line par guna sabse chhote float se neeche gir jaata hai aur har bhasha ka score 0 ho jaata hai.

**Jode gino, smooth karo, logs jodo, sabse bada lo.**
