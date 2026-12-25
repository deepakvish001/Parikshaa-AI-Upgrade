## Samasya

**Batao ki har row poori hai ya nahi, aakhri ko chhod kar, jiske students left me saje hon.**

```text
Input   Output
5       YES
2 3
4 5
0 0
0 0
0 0
```

1 aur 2 students wali rows poori hain. Aakhri row me student 2 ke neeche 4 aur 5 sabse left par hain, to jawab YES hai.

## Samasya samjho

- Jagah wo hai jahan kisi mentor ke neeche ek student khada ho sakta hai.
- Aakhri row adhoori ho sakti hai, par sirf right wale sire par.
- Akela head pehle se theek bhara hai.

> **Note:** Itna kaafi nahi ki har mentor ke paas right se pehle left junior ho. Rows alag alag mentors ke beech bhi bharni chahiye.

## Hal tak pahuncho

### Example 1: ek leaf jo jaldi aa gaya

Head ke juniors A aur B hain. A ke neeche koi nahi, B ke neeche left par C hai. Level order me jagah hain A, B, khaali, khaali, C. C khaali jagah ke baad aata hai, to jawab NO hai.

**Kyun ye example?** Yahan har mentor akele me theek lagta hai, aur galti sirf row order se dikhti hai.

### Brute force

Jagahon ko heap ki tarah number do: head 1, left 2p, right 2p + 1, aur dekho ki sabse bada number n hai. Ye sahi hai, par lambi line me numbers hazaron bits ke ho jaate hain.

### Optimal

Head se shuru karke queue ke saath level dar level chalo. Har student ki left jagah aur phir right jagah dekho. Khaali jagah mile to flag lagao. Flag lagne ke baad student mile to NO. Warna use queue me daalo. Queue bina dikkat khatam ho to YES.

## Code likho

Input padho, `isComplete` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mentor-chart-filled-pr-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf heights ya leaf depths check karna. Unse aakhri row ke beech ka gaddha nahi dikhta.

**Complete ka matlab: level order me pehle gap ke baad koi node nahi.**
