## Samasya

**Khoonti ke gird circle par sabse zyada aur sabse kam oonchai nikalo, aur sabse oonchi jagah ki direction.**

```text
Input     Output
3         6.000000 1.000000 26.565051
5 4 2 1   12.000000 4.000000 90.000000
1 0 3 2   18.000000 18.000000 0.000000
2 0 2 3
```

5, 4, 2 ke liye beech 3.5 hai, wave (1.5, 2) ki length yaani 2.5. Oonchaiyan 6 aur 1 hain.

## Samasya samjho

- Rassi apne square se ginti hai: do guni rassi har oonchai ko char guna kar deti hai.
- Symmetric table ke har kone mein `q` ka sirf aadha hota hai.
- Sabse oonchi aur sabse neechi jagah hamesha quarter turn door hoti hain.

> **Note:** Rassi 1 ki dono oonchaiyan us symmetric table ke eigenvalues hain jiski rows p, q/2 aur q/2, r hain.

## Hal tak pahuncho

### Example 1: ek chhota saddle

1, 0, -3 aur rassi 2 lo. Beech -1 hai, wave 2. Rassi 1 par oonchaiyan 1 aur -3 hain; rassi 2 par 4 aur -12. Teer (2, 0) east ko dekhta hai, isliye direction 0 hai.

**Kyun ye example?** Isme khoonti ke upar aur neeche dono taraf ki oonchai dikhti hai.

### Brute force

Sabse oonchi aur sabse neechi jagah par raasta samtal hota hai. Har khoonti ke liye quarter turn ko lagbhag 60 baar aadha karke samtal jagah dhoondo.

### Optimal

Double angle se rassi 1 par oonchai (p + r)/2 + (p − r)/2 cos 2θ + q/2 sin 2θ hai. Aakhri do hisse ek fixed teer aur length 1 ke ghoomte teer ka dot product hain, isliye wo fixed teer ki length aur uske minus tak jaate hain. Top tab hai jab 2θ fixed teer ki direction ho. Use aadha karo, aur negative ho to 180 jodo.

## Code likho

Input padho, `around_the_peg` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Angle sirf q / (p − r) se lena. Jab p, r se chhota ho, to wo sabse neechi jagah hai.

**Circle par square wali shape ek beech aur ek wave hai.**
