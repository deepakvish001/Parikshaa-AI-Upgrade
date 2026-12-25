## Samasya

**Saanjha kharcha account rakho aur har command ka jawab do, cancel samet.**

```text
Input                             Output
8                                 OK
ADD asha                          OK
ADD bala                          OK
ADD chand                         BILL 1 34 33 33
BILL asha 100 3 asha bala chand   BILL 2 16 17 17
BILL bala 50 3 asha bala chand    50
BALANCE asha                      chand 50
TOP                               OK
PAY chand asha 20
```

Pehle 100 ke bill me teen logon ka share 33 hai aur 1 rupaya bachta hai, to asha ko 34 lagta hai. Doosre 50 ke bill me do rupaye bachte hain, jo bala aur chand ko jaate hain, kyunki unhone kuch nahi uthaya.

## Samasya samjho

- Positive balance matlab paise tumhe milne hain; negative matlab tumhe dene hain.
- Spare rupaye ka niyam history par tika hai, isliye wo state ka hissa hai.
- Cancel hua bill koi nishaan na chhode, spare ginti me bhi nahi.

> **Note:** Fail hui command kuch nahi badalti aur id nahi leti.

## Hal tak pahuncho

### Example 1: ek cancel jo badal deta hai ki spare rupaya kaun dega

Members p aur r lo aur 7 ka bill dono me baanto. p pehle juda, to p 4 dega aur r 3, aur p ki ginti 1 hui. Doosre 7 ke bill me spare rupaya r ko jaata hai. Ab pehla bill cancel karo: p ki ginti 0 aur r ki 1, to teesre 7 ke bill me p ko phir 4 lagta hai.

**Kyun ye example?** Isse dikhta hai ki cancel ko paise ke saath counter bhi wapas laana hai.

### Brute force

Saare bills aur payments ki list rakho aur poochhe jaane par balance shuru se banao. 30000 commands par ye karodon steps hai.

### Optimal

Har member ka balance aur spare ginti rakho. Bill par listed logon ko (spare ginti, joining number) se sort karo aur pehle `amount mod k` logon ko ek rupaya zyada do. Kisko kya laga, bill ke andar save karo. Cancel theek wahi numbers ulta karta hai, kuch dobara nahi ginna padta. TOP zyada se zyada 100 members dekhta hai.

## Code likho

Input padho, `runKitty` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flat-kitty-fair-spare-rupees-run]]

Time complexity O(q · M), M ≤ 100 members hai aur extra space O(q · k) hai.

Aam galti: cancel ke waqt shares dobara nikaalna. Tab tak counters badal chuke hote hain, to shares alag aate hain; saved wale lo.

**Kisi kaam ko undo ke laayak banane ke liye save karo ki usne kya kiya, ye nahi ki tum ab kya karte.**
