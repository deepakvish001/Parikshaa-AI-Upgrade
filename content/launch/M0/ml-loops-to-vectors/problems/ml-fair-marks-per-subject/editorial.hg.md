## Samasya

**Har mark ko aise badlo ki wo bataye ki apne subject ke average se kitna door hai, us subject ki range ke hisaab se.**

```text
Input     Output
2         0.500000 -0.333333
3 2       0.000000 -0.333333
80 20     -0.500000 0.666667
60 20     0.000000 0.500000 -0.500000
40 26     0.000000 -0.500000 0.500000
2 3
50 8 10
50 4 30
```

Pehle subject ka average 60 aur range 40 hai, isliye 80, 60 aur 40 bante hain 0.5, 0 aur -0.5.

## Samasya samjho

- Average aur range subject ke hote hain, isliye dono ki ginti `d` hai.
- Jis subject mein marks same hain uski range 0 hai, aur uske fair marks 0 hain.

> **Note:** Seekhne wale programs apne data ke saath sabse pehle yahi karte hain. Iske bina bade numbers wala column sirf isliye zyada gina jaata ki uske numbers bade hain.

## Hal tak pahuncho

### Example 1: daud ke do games

Do bachchon ke ek game mein 10 aur 14 points hain aur doosre mein 200 aur 300. Averages 12 aur 250 hain, ranges 4 aur 100. Pehle bachche ko -2 / 4 = -0.5 aur -50 / 100 = -0.5 milta hai. Doosre ko 0.5 aur 0.5.

**Kyun ye example?** Dono games ke numbers bahut alag hain, phir bhi fair marks same nikalte hain.

### Brute force

Python loops mein ek-ek subject aur ek-ek mark par jao. Jawab sahi hai, par 60,000 marks mein se har ek par Python ka ek dheema step lagta hai.

### Optimal

Axis 0 par average, sabse bada aur sabse chhota mark nikalo. Har result ka shape `(d,)` hai. Table ka shape `(n, d)` hai, isliye aakhri axis fit hain aur NumPy wahi row har bachche ke liye use karta hai. Divide se pehle jahan range 0 hai wahan 1 rakho. Wahan upar 0 hai, isliye jawab 0 hi rehta hai.

## Code likho

Input padho, `fair_marks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * d) hai aur extra space O(n * d) hai.

Aam galti: Axis likhna bhool jaana. `marks.mean()` poori table ka ek hi number hai. Wo bhi bina error ke broadcast ho jaata hai, isliye koi warning nahi milti.

**Pehle facts ki ek row nikalo, phir use table ki har row se milne do.**
