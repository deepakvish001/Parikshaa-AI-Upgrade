## Samasya

**Naapo ki sabse paas wala student border se kitna door hai, un students ke naam do, aur border ko sabse achhi jagah khiskao.**

```text
Input     Output
2         0.400000000 -16.000000000 1.200000000
4 2 -12   3
3 4       -2.000000000 0.000000000 -1.000000000
4 3 1     2
2 4 1
0 1 -1
2 1 -1
3 1 1
1
2 1
-1 1
1 -1
```

Chautha student sirf 2 / 5 = 0.4 door hai. Khiskane ke baad doosra aur chautha student dono 1.2 door hain.

## Samasya samjho

- Student galat side par ho to signed distance negative hoti hai.
- Kai students ki sabse chhoti distance ek ho sakti hai; sab list mein aate hain.
- Naya `b` aadha number ho sakta hai, aur sabse bada gap negative bhi ho sakta hai.

> **Note:** Border ko `2w` aur `2b` se likhne par border wahi rehta hai. Scores double ho jaate hain, par distances nahi badalti, kyunki `w` ki length bhi double hoti hai.

## Hal tak pahuncho

### Example 1: har student ka ek number

`w` 2 hai, `b` -6. Pass 4 aur 6 par, fail 1 aur 2 par. Signed scores 2, 6, 4 aur 2 hain. Length 2 hai, isliye gap 1 hai, pass 4 aur fail 2 par. Sabse achha border 3 par hai, jahan wo abhi hai.

**Kyun ye example?** Isse dikhta hai ki sabse achhi jagah par dono taraf ek sabse paas wala student hota hai.

### Brute force

Har score plain loops se nikalo aur sort karo. Ye sahi hai, par `n` guna `d` dheeme steps lagte hain.

### Optimal

`X @ w` ek baar nikalo. `b` jodkar labels se guna karo aur minimum lo; whole numbers compare karo, aur length se bhaag sirf ant mein do. Khiskane ke liye sirf sabse neeche wala pass aur sabse upar wala fail zaroori hain. Bada `b` pehle ki madad karta hai aur doosre ka utna hi nuksaan, isliye dono mein se chhoti distance tab sabse badi hai jab dono barabar hon. Wahi beech hai.

## Code likho

Input padho, `gap_of_the_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d) hai aur extra space O(n) hai.

Aam galti: Ties dhoondhne ke liye bhaag dene ke baad distances compare karna. Whole numbers barabar hote hain ya nahi; round hue fractions aakhri digit mein alag ho sakte hain.

**Gap sabse paas wale student ka hota hai, average student ka nahi.**
