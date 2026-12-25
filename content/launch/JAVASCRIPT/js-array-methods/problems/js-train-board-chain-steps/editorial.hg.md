## Samasya

**Array par steps ki chain kaise banayein ki har pehla view kaam ka rahe?**

```text
Input           Output
3               mail/2/20 rajdhani/4/30
rajdhani 4 30   rajdhani/4/30 local/1/5 mail/2/20
local 1 5
mail 2 20
4
late 0 10
sort 1 delay
show 2
show 0
```

Sample 1 mein view 1 view 0 se banta hai aur view 2 view 1 se. Pehla `show` sorted jodi print karta hai. Doosra dikhata hai ki view 0 mein teeno trains abhi bhi aane wale order mein hain.

## Samasya samjho

- Ek view aage ki kai commands ka source ban sakta hai.
- `list()` se mila array ulta kiya jaata hai aur usme ek extra train judti hai, isliye wo view ka apna array nahi hona chahiye.

> **Note:** chaining ke liye bas itna chahiye ki har method wahi methods wala object return kare.

## Hal tak pahuncho

### Example 1: ek list se do views

View 0 mein delays 30, 5, 20 maano. `sort 0 delay` view 1 banata hai: 5, 20, 30. Ab `half 0 0` ko view 0 ki positions 0 aur 2 rakhni hain, yaani 30 aur 20. Agar sort ne view 0 ko hila diya hota to 5 aur 30 aate. Isliye sort ko copy par chalna hai.

**Kyun ye example?** doosri branch pehli ke kiye kisi bhi badlav ko pakad leti hai.

### Brute force

Har view ke liye sirf wo steps rakho jinse wo bana, aur dikhate waqt pehli list se dobara chalao. Kuch kharab nahi ho sakta, par wahi kaam baar baar hota hai.

### Optimal

`chain(items)` array copy karta hai aur aise functions ka object deta hai jo us copy par closure rakhte hain. `where` aur `change` `filter` aur `map` use karte hain, jo naye arrays banate hain. `sortedBy` `sort` se pehle `slice` se copy karta hai. `first` `slice(0, k)` leta hai. Har ek apna naya array `chain` ko deta hai, isliye result mein phir saare methods hote hain. `list` ek aur copy return karta hai.

## Code likho

Input padho, `chain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n log n) hai aur extra space O(q * n) hai.

Aam galti: naya array usi object mein rakhna aur `this` return karna. Chain to ban jaati hai, par view ek hi rehta hai.

**Jo step nayi cheez return kare, use jitni baar chaho branch kar sakte ho.**
