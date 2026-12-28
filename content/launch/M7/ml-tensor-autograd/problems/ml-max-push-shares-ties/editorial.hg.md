## Samasya

**Sheet ko kisi bhi axes par maximum do aur aisa push jo slope jeetne walon ko wapas de.**

```text
Input         Output
1             7.000000 5.000000
2 2 3 1       0.000000 0.500000 0.500000 0.000000 0.000000 10.000000
4 7 7 2 1 5
1 drop
1 10
```

Row 4, 7, 7 mein do numbers jeette hain, isliye har ek ko slope 1 ka aadha milta hai; row 2, 1, 5 mein sirf 5 jeetta hai aur poora 10 leta hai.

## Samasya samjho

- Ek group wo saare numbers hain jinki jagah bache hue axes par ek hi hai.
- `axis` kuch nahi, ek axis ya kai axes ho sakta hai, aur negative axes ant se gine jaate hain.
- Saare sawaalon ke slopes ek hi sheet par judte hain.

> **Note:** Barabari par maximum mein kona hota hai aur ek pakka derivative nahi hota. Barabar baantna ek chunaav hai; group par uska sum hamesha wahi slope hai jo aaya tha.

## Hal tak pahuncho

### Example 1: do teams, ek barabari

Sheet ki rows 6, 2 aur 6, 9 hain. Axis 0 par maximum lo, seed 8 aur 3. Pehle column mein 6 aur 6 hain: do jeete, 4 har ek ko. Doosre column mein 2 aur 9 hain: 9 ko 3 milta hai. Slopes 4, 0 aur 4, 3 hain.

**Kyun ye example?** Ek column mein barabari hai aur doosre mein nahi, isliye poori sheet ki ek hi ginti galat hoti.

### Brute force

Har jagah par jao, uska group dhoondho aur tulna karo. 50,000 numbers par 200 sawaal matlab 10 million dheeme steps, aur jagahon ka hisaab aasaani se galat hota hai.

### Optimal

Maxima lo aur reduce hue axes ko length 1 par rakho. Tab `value == top` har group ke jeetne walon par ek saath nishaan lagata hai, aur unhi axes par nishaan ka sum unhe ginta hai. Push mein aane wale slope ko usi shape mein reshape karo: caller ne axes rakhe ya nahi, farq nahi padta. Nishaan guna slope bata count sheet mein judta hai.

## Code likho

Input padho, `max` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q · N) hai aur extra space O(N) hai.

Aam galti: Pehle maximum ki jagah lena. Ye tab tak sahi lagta hai jab tak do numbers barabar na hon, aur round ya clip kiye data mein aisa roz hota hai.

**Slope jeetne wale lete hain, aur barabar jeetne wale barabar hissa lete hain.**
