## Samasya

**Har sawaal ke liye batao ek row me k passes ke baad tray kiske paas hai.**

```text
Input            Output
7                3 6 4 1
1 2 3 4 5 -1 6
4
2 1
4 2
6 4
1 7
```

Pehla sawaal row 2 3 me 2 se ek pass karta hai, to 3. Head apni row me akela hai, to saat passes bhi 1 par hi lautate hain.

## Samasya samjho

- Row matlab barabar depth wale saare employees.
- Sabse right wale ke baad tray sabse left wale ke paas jaati hai.
- Ek sawaal agle sawaalon me kuch nahi badalta.

> **Note:** k ek arab tak ho sakta hai, to passes ek-ek karke nahi kar sakte.

## Hal tak pahuncho

### Example 1: teen logon ki row

Row `8 3 6` lo aur sawaal: 3 ke paas tray hai, 5 baar pass hoti hai. 3 jagah 1 par hai. (1 + 5) % 3 = 0, to tray 8 ke paas hai.

**Kyun ye example?** Passes row se zyada hain, to tray ghoom kar aati hai.

### Brute force

Har sawaal ke liye x wali row dhoondo aur ek-ek seat aage badho. Remainder lene ke baad bhi lambi row me bahut sawaalon par kharcha zyada hai.

### Optimal

Tree par row-dar-row ek baar chalo. Har row ko list me rakho aur har employee ke liye uski row aur jagah yaad rakho. Sawaal me jagah me k jodo aur row size se remainder lo. Wahi index seedha jawab deta hai.

## Code likho

Input padho, `teaHolders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tea-tray-goes-round-its-row-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: har pass ke liye tray ko ek baar chalana, ya row ke aakhir par ruk jaana.

**List me k baar ghoomna ek remainder hai.**
