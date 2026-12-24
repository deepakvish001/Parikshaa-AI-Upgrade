## Samasya

**Bartanon ka ek group chun kar shelf zyada se zyada bharo.**

```text
Input     Output
4 10      10
7 6 4 2
```

Bartan 7, 6, 4, 2 aur shelf 10 ho, to group 6 aur 4 poore 10 cm bhar deta hai.

## Samasya samjho

- Har bartan ya to shelf par hai ya nahi.
- Chune hue bartanon ki total chaudai `L` se zyada nahi ho sakti.
- Kuch bhi fit na ho to jawab `0` hai.

> **Note:** Sabse bada total chahiye, bartanon ki ginti nahi.

## Hal tak pahuncho

### Example 1: greedy ka jaal

Shelf 8 lo aur bartan 5, 4, 4. Pehle 5 lene par 3 bachta hai aur koi bartan fit nahi hota, to 5 milta hai. Do 4 wale bartan 8 dete hain.

**Kyun ye example?** Isse dikhta hai ki sabse bada bartan pehle lena nuksaan kar sakta hai.

### Brute force

Bartanon ka har group try karke total dekho. 100 bartanon par 2^100 groups hain, jo namumkin hai.

### Optimal

Alag groups aksar ek hi total dete hain, isliye sirf totals yaad rakho. Shuru me total 0 possible hai. Har x chaudai ke bartan ke liye t ko L se x tak chalo aur t ko possible mark karo agar t - x possible hai. Ant me sabse bada possible total print karo. Kharcha n guna L, karib das lakh steps.

## Code likho

Input padho, `longestFill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kiln-shelf-longest-fill-run]]

Time complexity O(n · L) hai aur extra space O(L) hai.

Aam galti: t ko upar ki taraf chalana. Tab ek hi bartan baar baar gin liya jaata hai.

**Jab har item ek hi baar lag sakta ho, totals ko ulta chalao.**
