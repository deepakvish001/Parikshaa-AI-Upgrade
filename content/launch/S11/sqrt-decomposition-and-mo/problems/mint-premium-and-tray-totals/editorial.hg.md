## Samasya

**Trays ki kisi bhi range ki kul value batao jab poore mint mehenge hote rehte hain.**

```text
Input               Output
6 6                 210
10 20 30 40 50 60   150
1 2 1 3 1 2         15
2 1 6               425
1 1 5
2 2 5
1 2 100
2 1 1
2 1 6
```

Chhe trays ka jod 210 hai. Mint 1 ko 5 milne ke baad trays 2, 3, 4 aur 5 me 20, 35, 40 aur 55 hain, jo 150 hai.

## Samasya samjho

- Badlaav mint par hota hai, trays ki range par nahi.
- Sawaal trays ki range par hota hai, mint par nahi.
- Bina coin wala mint kuch nahi badalta.

> **Note:** Totals 32-bit se bade ho jaate hain, to 64-bit numbers lo.

## Hal tak pahuncho

### Example 1: ek common mint aur ek rare mint

4 trays lo jinki values 1 2 3 4 aur mints 1 1 1 2 hain, do-do ke blocks me. Block sums 3 aur 7 hain. Mint 1 ko 10 milta hai, uske pehle block me do coins aur doosre me ek hai, to sums 23 aur 17 ho jaate hain.

**Kyun ye example?** Heavy mint har block ko ek hi baar chhoota hai, chahe usme kitne bhi coins hon.

### Brute force

Mint ke har coin me d jodo aur range ko tray-tray jodo. Har event n steps ka hai, sabse bade input par lagbhag ek billion.

### Optimal

Stored values kabhi mat badlo. `added[m]` rakho, to tray ki value `value[i] + added[mint[i]]` hai. Lagbhag √n trays ke har block ka sum rakho. √n tak coins wala mint apni har tray ke block me d jodta hai. Usse zyada coins wala mint heavy hai, aise mint kam hain, aur har ek ke liye store karte hain ki kis block me uske kitne coins hain; uska badlaav blocks par ek pass hai. Sawaal poore blocks sums se padhta hai aur dono sire tray-tray.

## Code likho

Input padho, `trayTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mint-premium-and-tray-totals-run]]

Time complexity O((n + q) · √n) hai aur extra space O(n) hai.

Aam galti: bahut bade mint ke har coin ko update karna. Tez tree bhi madad nahi karta, kyunki dikkat coins ki ginti hai.

**Bade group ko blocks se sambhalo aur chhote group ko uske members se.**
