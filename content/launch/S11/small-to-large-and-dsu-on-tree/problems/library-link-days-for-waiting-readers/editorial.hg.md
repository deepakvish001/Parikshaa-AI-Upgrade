## Samasya

**Har intezaar karte reader ke liye wo pehla din batao jab uske linked branches ke group ke paas uska title ho.**

```text
Input     Output
5 2 5 4   2 4 0 -1 2
2 7
4 9
1 7
3 9
2 7
5 4
3 7
1 3
2 1
4 5
5 3
```

Sample 1 me din 2 ka link branch 2 ko, jiske paas title 7 hai, branches 1 aur 3 ke group me laata hai. Readers 1 aur 5 wahan intezaar kar rahe the, to unka jawab 2 hai.

## Samasya samjho

- Group un branches ka set hai jo khule links se judi hain.
- Copy kabhi khatam nahi hoti, to ek copy apne group ke har reader ko serve karti hai.
- Din 0 ka matlab hai reader ki apni branch ke paas title tha.

> **Note:** Group sirf badhta hai, to title ek baar aa gaya to rehta hai. Isliye har reader ko theek ek baar jawab milta hai.

## Hal tak pahuncho

### Example 1: dono taraf intezaar karte do readers

Maano branch 1 aur branch 2 par title 5 ka ek ek reader hai, aur branch 3 ke paas copy hai. Link 1-2 ko dono taraf "intezaar" milta hai, to dono lists jud jaati hain. Link 2-3 ko us list ke saamne "available" milta hai, aur dono readers ko din 2 milta hai.

**Kyun ye example?** Isme common title ke teeno cases dikhte hain: dono intezaar me, ek ke paas hai, ya dono ke paas hai.

### Brute force

Har link ke baad har intezaar wale reader ko har holding se milao. Ye 25000 din guna 20000 readers hai, holdings dekhne se pehle hi.

### Optimal

DSU lagao. Har group ke liye title se ek map rakho, jisme "available" ho ya intezaar wale readers ki list. Alag groups ke beech link aaye to chhote map par chalo aur har title bade me dhoondo. Jo title nahi hai use wahan le jao. Ek taraf available ho aur doosri intezaar me, to un readers ko aaj ka din do aur title available ho jaata hai. Dono intezaar me hon to dono lists jodo, chhoti ko lambi me. Dono maps ke titles alag hon to chali hui entry kam se kam do guna bade map me jaati hai, yaani karib 15 baar se zyada nahi chalti; dono taraf wale title se ek entry kam ho jaati hai, aur kul kaam O((h + r) log n) hi rehta hai.

## Code likho

Input padho, `servedDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:library-link-days-for-waiting-run]]

Time complexity O((h + r) log n + m α(n)) hai aur extra space O(n + h + r) hai.

Aam galti: sirf ye check karna ki chhoti taraf se copy badi taraf jaati hai ya nahi, ulti taraf nahi.

**Jab do groups milte hain, to naya kuch sirf chhote group ki keys se ho sakta hai.**
