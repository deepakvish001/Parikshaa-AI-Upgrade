## Samasya

**Har change ke baad batao ki ring zyada se zyada kitne letters sort kar sakti hai.**

```text
Input     Output
3 2       5
6 0 0     2
2 3 5
3 1 1
1 6 2 3
2 0 0 3
```

Shuru me office 1 ke paas 6 letters, counter 2 aur van 3 hai; office 2 ka counter 3 hai. Pehla change office 1 ko wahi values deta hai, aur 2 + 3 = 5 letters sort hote hain. Doosra change office 2 ka counter band karta hai, to sirf 2 bachte hain.

## Samasya samjho

- Van sirf ek step jaati hai, aur hamesha ring ke agle office tak.
- Counter limit apne aur aane wale letters ko milakar hai.
- Changes jud jaate hain: har ek bana rehta hai.

> **Note:** Greedy walk ko pata hona chahiye ki aakhri van office 1 par kya laati hai, yahi ring ka phanda hai.

## Hal tak pahuncho

### Example 1: do office

a = 5, 1, c = 2, 6, w = 2, 4 lo. Office 1 2 sort karta hai aur 2 office 2 bhejta hai. Office 2 apna 1 letter aur aaye 2 sort karta hai, 6 se kaafi kam. Total 5 hai. Baaki sab rokne wali limits: counter 1 ka kharcha 2, van 1 ka 2, aur office 2 ke letters ka 1.

**Kyun ye example?** Isse dikhta hai ki limits ka sabse sasta set best flow ke barabar hai.

### Brute force

Andaza lagao ki office n se office 1 par kitne letters aate hain, phir ring par greedy chalo. Kharcha q guna n guna van size hai, 10^6 tak ki values par bekaar.

### Optimal

Best flow sabse saste cut ke barabar hai. Har counter ko ek bit do: paid (uski limit hi rok hai) ya free. Office i ka apna counter free ho to wo a[i] chukata hai, kyunki uske letters sirf source par ruk sakte hain. Counter paid ho to agla counter bhi paid hone par kuch nahi, warna min(a[i], w[i]). Total ring me padosi bits par sum hai. Har office ka 2 by 2 min-plus matrix segment tree me rakho; change ek path update karta hai, aur jawab root ki chhoti diagonal entry hai.

## Code likho

Input padho, `sortedLetters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mail-vans-around-ring-of-offic-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: product ki koi bhi entry le lena, jisse ring khul jaati hai.

**Updates wala ring par flow aksar har node par kuch states wala cut ban jaata hai.**
