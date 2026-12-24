## Samasya

**Attack wale squares par bina kadam rakhe raja ko manzil tak sabse kam moves me pahunchao.**

```text
Input   Output
4 4     3
.E..
.B..
K...
R...
```

Raja ke neeche wala rook uske upar ke squares par attack karta hai, aur bishop diagonals par. 3 moves ka raasta sabse bach jaata hai.

## Samasya samjho

- Mohra har us line ko rok deta hai jo us tak aati hai.
- Tumhara raja raaste ka mohra nahi hai.
- Raja asli raja jaisa chalta hai, 8 dishaon me ek square.

> **Note:** Attacks badalte nahi, isliye chalne se pehle ek baar nikaal sakte hain.

## Hal tak pahuncho

### Example 1: bishop ke peeche chhupa rook

Row `R.B..` lo. Rook columns 2 aur 3 dhakta hai aur bishop par ruk jaata hai. Bishop ke right wale squares rook se azaad hain, aur bishop row me attack nahi karta.

**Kyun ye example?** Isse dikhta hai ki attack kisi bhi mohre par rukta hai, chahe wo doosre kism ka ho.

### Brute force

Har square se 8 lines me pehle mohre tak chalo. Ek row aur 100000 columns ke board par ye karib das arab steps hain.

### Optimal

Ek disha me square par attack hai agar pichhle square par sahi mohra ho, ya wo khaali ho aur usi taraf se attack me ho. Rows aur columns aise kram me dekho ki pichhla square pehle ho chuka ho. Ye 8 dishaon ke liye karo, 4 rooks ke liye aur 4 bishops ke liye. Phir safe squares par BFS se jawab milta hai.

## Code likho

Input padho, `safeWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:king-walks-past-rooks-and-bish-run]]

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: attack ko mohron ke paar jaane dena, ya bhoolna ki manzil par bhi attack ho sakta hai.

**Khatron ko linear time me pehle nikaalo, phir aam search karo.**
