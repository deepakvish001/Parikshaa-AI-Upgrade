## Samasya

**Naapo ki scores kholi gayi rows ko baaki se kitna achha upar rakhte hain, saari rows mein aur phir har person ke andar.**

```text
Input                                       Output
1                                           0.437500 0.450000
6
0.9000 0.5000 0.5000 0.2000 0.8000 0.6000
1 0 1 1 0 1
7 7 7 3 3 5
```

Saari rows mein 8 mein se 3.5 jode jeete gaye. Persons 7 aur 3 ka 0.75 aur 0 hai, weights 3 aur 2 rows: 0.45.

## Samasya samjho

- Barabari aadhe jode ke barabar hai.
- Sirf dono labels wale persons gine jaate hain, upar bhi aur neeche bhi.
- Weight rows ki ginti hai, jodon ki nahi.

> **Note:** Dono jawab door ho sakte hain. Agar ek person ko har cheez par bada score milta hai, to kul number persons ko mila deta hai, jabki app do persons ki rows ko kabhi nahi milata.

## Hal tak pahuncho

### Example 1: paanch rows

Scores 0.2 (0), 0.4 (1), 0.4 (0), 0.7 (1), 0.9 (0). Jagah 1, 2.5, 2.5, 4, 5 hain. Kholi gayi rows ke paas 2.5 + 4 = 6.5 hai. 1 + 2 = 3 ghatao: 2 guna 3 = 6 jodon mein se 3.5 jeete, yaani 0.583333.

**Kyun ye example?** Isme do alag labels ke beech barabari hai, jahan seedhe ranks fail hote hain.

### Brute force

Har kholi gayi row ko har baaki row se milao. 50,000 rows par ye 600 million jode ho sakte hain.

### Optimal

Kholi gayi row ki jagah apne neeche ki rows, khud ko, aur aadhi barabari ko ginti hai. Saari kholi gayi rows par iska jod jeete hue jode aur kholi gayi rows ke aapas ke jode hain, jo hamesha P(P+1)/2 hote hain. Isliye ek sort kaafi hai. Persons ke liye person aur phir score se sort karo, har person par jagah aur barabari phir se shuru karo, aur weight wali ginti se har person ka jod lo. Saari rows ek saath matlab wahi cheez ek person ke saath.

## Code likho

Input padho, `order_quality` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Barabari ko persons ke paar jaane dena, ya ek label wale person ki rows ko neeche ke sum mein rakhna.

**Ranks ka jod har jode ka nateeja jaanta hai.**
