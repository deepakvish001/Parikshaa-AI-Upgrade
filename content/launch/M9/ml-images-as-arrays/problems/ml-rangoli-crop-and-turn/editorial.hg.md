## Samasya

**Photo par crop, mirror, turn aur frame ki list diye gaye order mein chalao.**

```text
Input               Output
2                   2 1 1
2 3 1 2             1
1 2 3               2
4 5 6               3 4 3
turn 1              0 0 0 0 0 0 0 0 0 0 0 0
crop 0 1 2 1        0 0 0 40 50 60 10 20 30 0 0 0
1 2 3 2             0 0 0 0 0 0 0 0 0 0 0 0
10 20 30 40 50 60
mirror
pad 1 0
```

2 x 3 wali photo 3 x 2 ban jaati hai, rows 4 1, 5 2 aur 6 3. Row 0, column 1 se crop phir 1 aur 2 rakhta hai.

## Samasya samjho

- Row column se pehle aati hai, array mein bhi aur crop box mein bhi.
- Crop box us waqt ki photo mein ginta hai.
- Channel axis kabhi nahi hilta.

> **Note:** Quarter turn se height aur width badal jaate hain. Square photo par is badlaav ki galti chhupi rehti hai, isliye aisi photo par test karo jo square na ho.

## Hal tak pahuncho

### Example 1: teen ki patti

Photo ek row hai: 7, 8, 9. Mirror se 9, 8, 7 milta hai. Ek clockwise turn use khada karta hai: upar 9, phir 8, phir 7. Row 1 se 2 rows ka crop 8 aur 7 chhodta hai.

**Kyun ye example?** Turn kis taraf jaata hai ye dekhne ke liye ek row kaafi hai: baayan sira upar jaata hai.

### Brute force

Har step ke liye pixel by pixel nayi list banao. Ye sahi hai, bas poore array ke operations se dheema.

### Optimal

Abhi ki photo ko ek variable mein rakho. Crop dono axes par slice hai, jisme end = start + length. Mirror column axis ko ulta padhta hai. Turn `np.rot90` hai jisme `k` ka sign badla hua hai; wo koi bhi whole number leta hai. Frame `v` se bhara naya array hai jiske beech mein photo aati hai. Sirf frame numbers copy karta hai; baaki unhi numbers ko doosre tareeke se dekhte hain.

## Code likho

Input padho, `edit_photo` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(sHWC) hai aur extra space O(HWC) hai.

Aam galti: Ye maan lena ki `np.rot90` clockwise ghumata hai. Wo ulti taraf ghumata hai, aur do quarter turns mein tumhe kabhi pata nahi chalega.

**Pehle axis ka naam lo, phir operation ek line ka hai.**
