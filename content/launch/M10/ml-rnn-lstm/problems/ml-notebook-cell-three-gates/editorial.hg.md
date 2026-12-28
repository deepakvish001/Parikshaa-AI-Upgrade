## Samasya

**Cell ko theek karo taaki uski dono states formulas ke hisaab se chalein.**

```text
Input             Output
1                 0.440565 1.380797
1 1 1 1
1.0
0.0
2.0
0.0 0.0 1.0 0.0
0.0 0.0 0.0 0.0
0.0 0.0 0.0 0.0
```

Cell 1.380797 ho jaati hai; hidden state uske tanh ka aadha hai, khud cell ka aadha nahi.

## Samasya samjho

- Ek hi matrix product chaaron hisson ke numbers banata hai.
- Teen hisse sigmoid se guzarte hain; sirf content tanh se.
- Hidden state nayi cell state use karti hai.

> **Note:** Aisi kram ki galti tab hoti hai jab weights ek library se doosri mein jaate hain. Shapes mil jaati hain, isliye sirf numbers milane se pata chalta hai.

## Hal tak pahuncho

### Example 1: haath se ek jaanch

Ek word jiska `a` = (0, 0, 3, -3) hai aur purani cell 2. Cell 1 + 0.5 guna 0.9951 = 1.4975 hai. Output gate 0.0474 hai, isliye hidden state 0.0474 guna 0.9048 = 0.0429 hai. Toota program -3 ko content aur 3 ko gate padhta hai: uski cell 0.5025 hai.

**Kyun ye example?** Aakhri do hisson ke sign ulte hain, isliye adla badli turant dikhti hai.

### Brute force

Formulas ko loops mein number dar number likho. Dheema hai, par chhote input par tez program ki jaanch ke liye achha hai.

### Optimal

Do sudhaar kaafi hain. Teesra hissa content hai aur chautha output gate, isliye kaat ke naam isi kram mein hone chahiye. Aur hidden state output gate guna cell ka tanh hai, jo use -1 aur 1 ke beech rakhta hai.

## Code likho

Input padho, `read_notes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n T k (d + k)) hai aur extra space O(n k) hai.

Aam galti: Pehle sudhaar ke baad ruk jaana. 1 se bade numbers tanh se gayab ho jaate hain, par badle hue hisse wahin rehte hain.

**Sahi shapes kuch saabit nahi karti; ek step haath se jaancho.**
