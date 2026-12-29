## Samasya

**Do rankings se ek list banao jinke numbers ek bhasha nahi bolte.**

```text
Input
2
{"engines": [{"name": "words", "better": "high", "rows": [["CYC/2#1", 120], ["PEN/14#2", 390]]}, {"name": "meaning", "better": "low", "rows": [["CYC/2#4", 210]]}], "k": 5}
{"engines": [{"name": "words", "better": "high", "rows": [["RAT/3#1", 55]]}, {"name": "meaning", "better": "low", "rows": null}], "k": 5}

Output
{"down": [], "hits": [["CYC/2", 32522], ["PEN/14", 16393]]}
{"down": ["meaning"], "hits": [["RAT/3", 16393]]}
```

CYC/2 ek list mein doosra aur doosri mein pehla hai. Kul 32522 points ke saath wo PEN/14 se aage nikalta hai, jo sirf ek engine ko mila.

## Samasya samjho

- `better` engine ka hai; use padho, numbers ke size se kabhi andaaza mat lagao.
- Jagah circulars ki hoti hai, tukdon ki nahi.
- Jo engine down hai wo points nahi deta aur uska naam aata hai, taaki kisi ka dhyan jaaye.

> **Note:** 60 ki wajah se pehli jagahein lagbhag barabar hain: 16393 aur 16129. Isliye dono engines ko milna, ek mein pehla hone se zyada gina jaata hai.

## Hal tak pahuncho

### Example 1: do engines aur teen circulars

Words: X 50, X 49, Y 10. Matlab, low: Y 3, Z 8. Words mein X jagah 1 aur Y jagah 2 par hai. Matlab mein Y jagah 1 aur Z jagah 2 par. Y ko 16129 + 16393 = 32522, X ko 16393, Z ko 16129.

**Kyun ye example?** Ye dikhata hai ki Y words mein sabse achha hue bina jeetta hai, aur X ka doosra tukda jagah nahi leta.

### Brute force

Har circular ko uska sabse achha number do, phir har ek ke liye gino ki kitne usse pehle hain. Yahi bina sort kiye jagah hai, quadratic time mein.

### Optimal

Har engine ke liye `(signed number, circular)` sort karo. Dekhe hue circulars ke set ke saath neeche chalo; naye ko set ka size jagah ki tarah milta hai, aur uske points ek dict mein jaate hain. Aakhir mein dict sort karo.

## Code likho

Input padho, `join` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r log r) per case hai aur extra space O(r) hai.

Aam galti: Dono scores ko 0 se 1 tak kheench kar jodna. Upar ka ek ajeeb score baaki sabko daba deta hai, aur screen har sawaal ke saath badalti hai.

**Scores na mil sakein to jagah milao.**
