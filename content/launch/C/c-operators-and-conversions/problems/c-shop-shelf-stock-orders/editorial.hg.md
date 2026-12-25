## Samasya

**`int` aur `unsigned int` ko bina surprise ke compare aur subtract kaise karein?**

```text
Input   Output
5 4     -1 OK 2
3       1 NO 2
4       -1 OK 12
-10     0 OK 0
12
```

5 bars par 3 ka order pass hota hai aur 2 bachte hain. 4 ke order mein 2 bars kam hain. 10 ka return 12 banata hai, aur 12 ka order shelf khaali kar deta hai.

## Samasya samjho

- `order` negative ho sakta hai, `have` kabhi nahi.
- Stock kisi bhi `int` se bada ho sakta hai, `4000000000` tak.

> **Note:** return compare mein hamesha stock se chhota aata hai.

## Hal tak pahuncho

### Example 1: chhote stock par ek return

`have = 3` aur `order = -2` lo. `order < have` likhne par C `-2` ko `4294967294` banata hai, to jawab milta hai ki order bada hai. Dono ko `long long` banane par `-2 < 3` sach hai aur result `-1` hai. Phir `3 - (-2)` `5` hota hai, naya stock.

**Kyun ye example?** seedha comparison aur asli comparison alag jawab dete hain.

### Brute force

Do cases banao. Return ke liye `0u - (unsigned)order` jodo. Sale ke liye do unsigned values compare karo aur tabhi ghatao jab kaafi ho. Chalta hai, par ek branch galat karna aasaan hai.

### Optimal

`long long` dono types ki har value rakh leta hai. Pehle convert karo, phir `<`, `>` aur `-` school wale hisaab jaise use karo. Cast operand par lagao, tayyar result par nahi: `(long long)(have - order)` mein der ho chuki hai, kyunki wrap ho chuka hai.

## Code likho

Input padho, `after_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: ye maan lena ki stock kam ho to `have - order` negative ho jaayega; unsigned arithmetic kabhi negative value nahi deta.

**Signed aur unsigned ko galti se mat milao: dono ko aise type mein badlo jo unhe rakh sake.**
