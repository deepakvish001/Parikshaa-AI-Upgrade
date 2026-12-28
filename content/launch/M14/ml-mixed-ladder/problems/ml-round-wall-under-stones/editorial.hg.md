## Samasya

**Wo circle chuno jise sabse zyada patthar support karte hain aur un pattharon par behtar circle fit karo.**

```text
Input        Output
1            10.000000 10.000000 5.000000 5
6 2 0.1 10
15 10
10 15
5 10
10 5
13 14
11 11
0 1 5
0 1 2
```

Paanch patthar (10, 10) se 5 door hain, isliye doosra triple jeetta hai. Patthar bilkul gol hon to wahi circle wapas aata hai.

## Samasya samjho

- Deewar ke andar ka patthar supporter nahi hai: sirf kinaara ginta hai.
- Sirf sakht badi ginti sabse achhe circle ko badalti hai, isliye barabari par pehla triple jeetta hai.
- Jo ginti return hoti hai wo sabse achhe circle ki hai, fit kiye hue ki nahi.

> **Note:** Zyadatar patthar phenke hue hon to teen saaf patthar kam milte hain. Isliye kai triples aazmate hain aur patthar vote dete hain.

## Hal tak pahuncho

### Example 1: teen patthar

Patthar (0, 0), (6, 0), (0, 8). Pehle ko origin maano to $12 a = 36$ aur $16 b = 64$, yaani centre (3, 4) aur radius 5. (3, 10) ka patthar 6 door hai aur tabhi support karta hai jab slack kam se kam 1 ho.

**Kyun ye example?** Isse dikhta hai ki ek patthar ko origin banane par unknowns ke square gayab ho jaate hain.

### Brute force

Triples ka loop aur andar pattharon ka loop 200 · 20,000 = 4 million doori nikalta hai, seedha Python program lagbhag itna hi jhel sakta hai.

### Optimal

Har triple mein uska pehla patthar ghatao; numbers whole aur chhote rehte hain, isliye product zero hona matlab bilkul seedhi line. Saari doori ek array step mein dekho. Fit ke liye $q = r^2 - a^2 - b^2$ rakho; jod $a$, $b$, $q$ mein aam least squares ban jaata hai. Pehle pattharon ko unki average jagah par lao, solve karo, phir wapas le jao.

## Code likho

Input padho, `find_wall` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m n) hai aur extra space O(n) hai.

Aam galti: Map ke raw numbers ka square lena. 1,000,000 ke paas ki jagah ka square $10^{12}$ ke paas hai, aur circle banane wale chhote farq kho jaate hain.

**Pattharon ko vote dene do, sirf voters par fit karo, aur square se pehle beech mein aa jao.**
