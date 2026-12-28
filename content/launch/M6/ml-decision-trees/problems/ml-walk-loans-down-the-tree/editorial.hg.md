## Samasya

**Har row ko node 0 se uske leaf tak bhejo, aur leaf ka number aur pooche gaye sawaalon ki ginti batao.**

```text
Input             Output
1                 0.900000 1
3 2 5             0.400000 2
0 30.00 3 1 0     0.100000 2
1 5.50 2 4 0
-1 0 -1 -1 0.40
-1 0 -1 -1 0.90
-1 0 -1 -1 0.10
30.00 9.00
42.00 5.50
31.00 8.00
```

Row 0 pehli limit ke barabar hai, isliye left jaati hai aur ek sawaal mein kaam khatam. Baaki do rows ko doosra sawaal bhi chahiye.

## Samasya samjho

- Limit ke barabar ka matlab left.
- Alag rows alag gehraai par ruk sakti hain.
- Ek node ka tree sirf leaf hai: zero sawaal.

> **Note:** Libraries tree ko aise hi arrays mein rakhti hain, kyunki arrays chhote hote hain, jaldi padhe jaate hain aur file mein aasani se save hote hain.

## Hal tak pahuncho

### Example 1: line mein do scooter

Node 0 column 0 ko limit 10 se poochta hai, left mein leaf 5.0 aur right mein node 2. Node 2 column 0 ko limit 20 se poochta hai aur uske leaves 6.0 aur 7.0 hain. Rows 8 aur 25 ke liye jagah ka array 0, 0 se pehle leaf aur node 2 par jaata hai, phir sirf doosri row 7.0 tak badhti hai. Sawaal 1 aur 2 hain.

**Kyun ye example?** Ek row ka kaam khatam hai jabki doosri abhi chal rahi hai, aur isi mein galti aasani se hoti hai.

### Brute force

Rows par ek ek karke chalo. 20,000 rows aur 750 sawaalon ki branch par ye laakhon dheeme Python steps hain.

### Optimal

`at` mein har row ka node rakho. Har round mein sirf wo rows rakho jinka node leaf nahi hai. Do index arrays se in rows mein se ek ek number uthao, unke nodes ki limit se compare karo aur agle nodes likho. Rounds utne hi hain jitna sabse lamba raasta, aur har round kuch array operations ka hai.

## Code likho

Input padho, `walk_down` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * depth) hai aur extra space O(n) hai.

Aam galti: Pehli row ke leaf par aate hi ruk jaana, ya leaf wali rows ko chalate rehna: unka column -1 hai, jise NumPy bina error ke aakhri column samajhta hai.

**Bheed ko level by level chalao, aur jo pahunch gaye unhe aaraam karne do.**
