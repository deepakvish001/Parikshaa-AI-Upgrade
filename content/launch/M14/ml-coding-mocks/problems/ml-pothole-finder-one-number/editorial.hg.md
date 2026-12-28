## Samasya

**Model ke boxes ko score ke order mein jaancho, ek asli gaddha ek baar, aur faislon ko ek number mein badlo.**

```text
Input             Output
1                 0.833333 2 1 1
3 4 0.5
1 0 0 4 4 0
1 10 0 14 4 0
1 20 0 24 4 1
1 0.9 0 0 4 4
1 0.6 10 0 14 4
1 0.7 30 0 34 4
1 0.8 20 0 24 4
```

Skip hua guess ginti mein nahi hai, isliye aakhri sahi guess jagah 3 par hai, 4 par nahi: uski precision 2/3 hai.

## Samasya samjho

- Order saare photos ka ek saath hai.
- `line` ke barabar overlap kaafi hai.
- Jo gaddha kisi ko nahi mila wo kuch nahi jodta, par $R$ mein phir bhi hai.

> **Note:** Aage ki sabse badi precision curve ke chhote daant hata deti hai. Agar lambi list zyada saaf hai, to user lambi list hi lega.

## Hal tak pahuncho

### Example 1: chaar guesses, teen gaddhe

Faisle galat, sahi, sahi, galat hain. Precisions 0, 1/2, 2/3, 1/2 hain. Dono sahi guesses 2/3 laate hain, kyunki 2/3 jagah 3 par aata hai. Number (2/3 + 2/3) / 3 = 0.444 hai.

**Kyun ye example?** Pehla sahi guess apne 1/2 se zyada laata hai.

### Brute force

Har guess ko har asli gaddhe se milao, aur har sahi guess ke liye aage ki saari precisions dobara. 15,000 guesses aur 3000 gaddhe plain loops mein 45 million overlaps hain.

### Optimal

Guess ka sabse achha gaddha pehle ke guesses par nirbhar nahi, kyunki mile hue bhi dekhe jaate hain. Isliye har photo ki ek overlap table sabko dhoondh leti hai. Phir ghatte score mein ek chakkar lagao, har gaddhe ke liye ek flag ke saath. Running sum se precisions, aur ant se running maximum se aage ki sabse badi milti hai.

## Code likho

Input padho, `finder_score` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(g * b + g log g), where b is the most real potholes in one photo hai aur extra space O(g + largest table of one photo) hai.

Aam galti: Skip hue guess ko ek jagah ginna: uske baad ki har precision chhoti ho jaati hai.

**Overlap se milao, score se jaancho, aur jo bacha uska average lo.**
