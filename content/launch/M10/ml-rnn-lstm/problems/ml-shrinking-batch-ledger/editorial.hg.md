## Samasya

**Bahut alag lengths wali rows par recurrent cell chalao, aur har step par sirf un rows ko chhuo jinme word bacha hai.**

```text
Input     Output
1         1 3 0 2
4 1 1     3 3 2 2
1 3 0 3   7 1 4 0 2 5 3 6
2         5
1         0.964028
0         0.566270
0         0.000000
0         0.642015
1
0
1
1
0
```

Step 0 par teen rows live hain aur step 1 aur 2 par do, isliye padded table ke 12 ki jagah 7 row-steps lagte hain.

## Samasya samjho

- `order` batata hai ki har sorted jagah par kaunsi original row khadi hai.
- `sizes` kabhi badhta nahi, aur uska sum words ki ginti hai.
- Khaali rows kabhi live nahi hoti, par padded run unka bhi kharch deta hai.

> **Note:** Deep learning libraries packed batch ko isi roop mein rakhti hain: data step ke kram mein aur har step ka size.

## Hal tak pahuncho

### Example 1: teen chhoti lines

Lengths 1, 3, 2 se order 1, 2, 0 aur sizes 3, 2, 1 milte hain. Row 0 word 0 se shuru hoti hai, row 1 word 1 se, row 2 word 4 se. Step 0 words 1, 4, 0 leta hai, step 1 words 2, 5, step 2 word 3. Padding ka kharch 9, packing ka 6: 3 bache.

**Kyun ye example?** Yahan order khud ko ulta nahi karta, isliye states galat tarah wapas bhejna turant dikh jaata hai.

### Brute force

Har step par saari rows dekho aur har row akele chalao. 3,000 rows aur 20,000 steps par ye asli kaam se pehle hi 60 million baar dekhna hai.

### Optimal

Stable sort ke baad ek step ki live rows shuru ka hissa hoti hain, isliye ek ginti kaafi hai. States ko sorted kram mein rakho aur sirf wahi hissa badlo. Step s par sorted row r ka word uski shuruaat plus s par hai. Khatam row apni final state ke saath neeche padi rehti hai. Ant mein sorted jagah r ki state row `order[r]` mein likho.

## Code likho

Input padho, `shrinking_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(S H (D + H) + N log N) hai aur extra space O(S H) hai.

Aam galti: Wapsi ke liye `h[order]` lena. Isse dobara sort hota hai; `order` mein likhna hai, usse padhna nahi.

**Aise sort karo ki live rows hamesha upar rahen, aur yaad rakho ki kaun kahan khada tha.**
