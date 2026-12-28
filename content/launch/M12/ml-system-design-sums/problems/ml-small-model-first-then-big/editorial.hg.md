## Samasya

**Har tarah ke sawaal ko aisi line do ki sab milakar vaada nibhe aur kharch sabse kam ho.**

```text
Input                                 Output
1                                     15 5 0.300 2.000
2 6 80
1 2
5 4
0 0 0 1 1 1
0.900 0.300 0.600 0.500 0.800 0.500
1 0 1 0 1 0
1 1 1 1 1 1
```

Slice 0 ek galat jawab rakhta hai, slice 1 chhote model ko chhodta hai, aur 15 mein chhah mein se paanch sahi hain.

## Samasya samjho

- Jis sawaal ka `conf` line ke barabar hai wo chhote model ke paas rehta hai.
- Line `2.0` chhote model ka daam bachati hai, isliye wo bahut oonchi line jaisi nahi hai.
- Vaada saare sawaalon ka hai, har slice ka alag nahi.

> **Note:** Har slice mein confidence ka matlab alag hai, isliye poore app ki ek line paisa barbaad karti hai.

## Hal tak pahuncho

### Example 1: do chhote slices

Slice 0 mein teen sawaal, small 1, big 3, `conf` 0.2, 0.5, 0.9; chhota model sirf aakhri par sahi, bada hamesha. Uski lines 3, 6, 9 mein 1, 2, 3 sahi deti hain. Slice 1 mein ek sawaal, small 1, big 1; sirf bada model sahi, isliye `2.0` 1 mein 1 sahi deta hai. `target` 75 par chaar mein se teen sahi chahiye: 6 + 1 = 7, lines 0.5 aur 2.0.

**Kyun ye example?** Isme ek beech ki line bhi hai aur ek slice bhi jo chhota model chhodta hai.

### Brute force

Lines ke saare combinations aazmao. 700 lines wale chaar slices hi 200 billion se zyada dete hain.

### Optimal

Slice ko `conf` se sort karo; running sums har line ka kharch aur sahi jawab dete hain. Phir ek table rakho: sahi jawabon ki har ginti ke liye slice `g` se aage ka sabse kam kharch. Ek line agle table ko apne sahi jawabon jitna khiskati hai aur apna kharch jodti hai. Vaada nibhane wali sabse sasti entry padho, barabari par sabse badi ginti, aur aage chalte hue table se milne wali sabse chhoti line lo.

## Code likho

Input padho, `cheapest_cascade` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 + n log n) hai aur extra space O(G · n) hai.

Aam galti: Pehle har paise par sabse zyada sahi jawab kharidna. Aakhri kharid zyada aage nikal sakti hai, jabki do saste step kaafi hote.

**Slices ke beech sirf sahi jawabon ki ginti maayne rakhti hai.**
