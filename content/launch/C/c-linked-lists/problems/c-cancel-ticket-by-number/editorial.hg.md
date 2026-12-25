## Samasya

**List se value aur jagah ke hisaab se nodes kaise hatate aur free karte hain?**

```text
Input     Output
4 2       2 5
5 8 3 8   1 5
T 8       held 1
S 2       5
```

`T 8` doosra aur chautha node hatata hai, to 5 aur 3 bachte hain. Phir `S 2` 3 ko hatata hai. Ek node abhi held hai, seat 5 wala.

## Samasya samjho

- `T` saare match hatata hai, `S` zyada se zyada ek node.
- Head badal sakta hai, isliye dono functions use return karte hain.

> **Note:** jo node list se nikla par drop nahi hua, wo `held` mein gina jaata hai.

## Hal tak pahuncho

### Example 1: aage do match

2, 2, 7, 2 lo aur 2 cancel karo. Head mein 2 hai: agle node par jao aur purana drop karo. Phir se 2 hai: wahi karo. Ab head 7 hai. 7 se aage dekho: agle node mein 2 hai, to 7 uska `next` le leta hai, jo `NULL` hai, aur wo node drop ho jaata hai. List mein sirf 7 bacha.

**Kyun ye example?** isme head par lagataar match hain aur ek tail par bhi.

### Brute force

Bachne wale tickets ki nayi list banao aur baaki drop karo. Sahi hai, par code aur `malloc` calls zyada lagti hain.

### Optimal

Pehle `while` se front saaf karo, kyunki naya head bhi match kar sakta hai. Phir ek bachne wale node `p` par khade hokar `p->next` dekho. Match ho to use yaad rakho, `p->next` ko uske `next` par lagao, aur drop karo, `p` ko hilaye bina. Warna aage badho. Jagah ke liye `k == 1` alag rakho; baaki jagah ke liye node `k - 1` tak jao aur agla node tabhi hatao jab wo ho.

## Code likho

Input padho, `cancel_number` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: `drop_ticket(gone)` ke baad `gone->next` padhna; wo memory ab tumhari nahi hai.

**Pehle link hatao, phir free karo, aur free hue node ko kabhi mat padho.**
