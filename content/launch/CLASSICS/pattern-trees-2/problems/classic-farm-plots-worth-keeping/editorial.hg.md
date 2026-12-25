## Samasya

**Theek wahi khet rakho jo limit ya usse bade total wale route par hain.**

```text
Input            Output
7 10             5
5 2 -1 4 1 3 8   1 2 3 4 7
1 1 2 2 3 3
```

Routes ka total 11, 8, 7 aur 12 hai. Limit 10 hai, to sirf khet 4 aur 7 tak ke routes good hain. Unme khet 1, 2, 3, 4 aur 7 aate hain.

## Samasya samjho

- Route ko end plot par hi khatam hona hai. Wo beech me nahi ruk sakta.
- Khet ko bachne ke liye bas ek good route chahiye.
- Limit ke barabar total good hai.

> **Note:** Jis khet se aage ek hi khet hai, wo end nahi hai. Uski khaali side koi route nahi hai.

## Hal tak pahuncho

### Example 1: achhi shuruaat ke baad nuksaan

Ek line me 3 khet lo jinke values 9, 1 aur -5 hain, aur limit 8 hai. Doosre khet par sum 10 hai, par akele route ka total 5 hai. To teeno khet hat jaate hain.

**Kyun ye example?** Isse dikhta hai ki route ke beech ka sum kuch tay nahi karta.

### Brute force

Har end plot se gate tak peeche chalo aur route good ho to use mark karo. Lambe farm aur 25000 side plots par ye karib 300 million steps hain.

### Optimal

Khet tab bachta hai jab usse guzarne wala sabse achha route good ho. Aage chalkar har khet ko gate se sum do. End plot ka best total wahi sum hai. Phir peeche chalkar har parent ko uske children ka sabse bada total do. Har khet do baar dekha jaata hai. Hatana apne aap hota hai: jis parent ke saare children fail hain, uska total bhi fail hai. Interview me yahi idea ek recursion me likhoge jo keep ya drop lautaye.

## Code likho

Input padho, `worthPlots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-farm-plots-worth-keepi-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: missing child ko route ka end maanna, jisse khet aise route ki wajah se bach jaata hai jo hai hi nahi.

**Sum neeche bhejo, best result upar lao.**
