## Samasya

**Leaf ka daam badhne ke saath sabse achhi kati tree ka peecha karo aur batao wo kahan badalti hai.**

```text
Input          Output
1              4
7 4            0.000000 4
1 2 100        8.000000 3
3 4 40         12.000000 2
5 6 30         30.000000 1
-1 -1 10       4 3 3 1
-1 -1 18
-1 -1 12
-1 -1 10
0 8 11.99 30
```

Node 2 ki cost 30 aur uski leaves ki 22 hai, isliye wo 8 par jhukta hai. Node 1 ki 40 aur 28, wo 12 par. Phir root 100 aur 70: 30.

## Samasya samjho

- Daam 0 par hamesha poori tree nahi hoti: jo sawaal kuch nahi bachate wo turant jaate hain.
- Ek hi daam wali branches saath jaati hain aur ek entry banati hain.
- Badlaav ke daam par chhoti tree hi rakhi jaati hai.

> **Note:** Rakhi hui trees ek ke andar ek hoti hain: jo branch gayi wo zyada daam par wapas nahi aati. Isliye upar ki taraf ek hi safar kaafi hai.

## Hal tak pahuncho

### Example 1: teen leaves ki branch

Ek node ki cost 50 hai. Uske neeche 11 ki leaf aur 20 ka node hai jiski leaves 4 aur 7 hain. Andar wala node 20 − 11 = 9 par barabar hota hai. Upar wala (50 − 22) / 2 = 14 par. Andar wala 9 par jaata hai. Ab upar wale ki leaves 11 aur 20 hain: 50 − 31 = 19. To daam hain 0, 9 aur 19.

**Kyun ye example?** Pehle cut ke baad upar wale node ka daam 14 se 19 ho jaata hai, isliye purana number galat hota.

### Brute force

Leaves ki har ginti ke liye sabse sasti kati tree nikalo, dono children ki tables jod kar, aur saare sizes compare karo. 2,000 leaves par ye slow Python mein lakhon table steps hain.

### Optimal

Leaves se upar jaate hue har node ke liye uske neeche ki leaves ki cost aur ginti likho. Barabari ka daam hai har bachi leaf par error ki badhat. Sabse chhote ko prune karo; tab sirf root tak ke raaste ke nodes badalte hain. Root ke leaf banne tak dohrao. Pooche gaye daamon ke liye `np.searchsorted` `side="right"` ke saath lo.

## Code likho

Input padho, `prune_by_price` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(nodes^2) in simple array steps, plus O(q log nodes) hai aur extra space O(nodes) hai.

Aam galti: Leaves ki ginti se bhaag dena. Prune hua node khud leaf ban jaata hai, isliye ek leaf kam bachti hai.

**Har branch se poochho wo har leaf par kitna kamaati hai, aur sabse kamzor ko pehle jaane do.**
