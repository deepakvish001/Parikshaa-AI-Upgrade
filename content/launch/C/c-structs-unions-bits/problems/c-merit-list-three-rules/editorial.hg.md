## Samasya

**Student records ke array ko teen rules wale order mein kaise lagate hain?**

```text
Input    Output
3        2 90 5
1 70 2   3 80 1
2 90 5   1 70 2
3 80 1
```

Marks 70, 90 aur 80 sab alag hain. Bade se chhote lagane par rolls 2, 3 aur 1 aate hain, aur har line mein usi student ke absent din rehte hain.

## Samasya samjho

- Array ka ek element poora record hai, isliye use move karne par teeno members move hote hain.
- Doosra aur teesra rule tabhi lagta hai jab pehle wale barabar hon.

> **Note:** roll numbers alag hain, isliye order hamesha poori tarah tay hota hai.

## Hal tak pahuncho

### Example 1: do ties

Rolls 8, 6 aur 2 lo, teeno ke 55 marks, absent 4, 1 aur 4 din. Marks kuch tay nahi karte. Roll 6 ke absent din sabse kam hain, wo pehle jaata hai. Roll 8 aur 2 dono ke 4 hain, isliye chhota roll 2, 8 se pehle jaata hai. Order 6, 2, 8 hai.

**Kyun ye example?** isme teeno rules ek ke baad ek lagte hain.

### Brute force

Array mein bacha hua sabse achha record dhoondo, use doosre array mein copy karo, aur dohrao. Bharosa karna aasaan hai, par utna hi bada doosra array lagta hai.

### Optimal

Ek function likho jo bataye ki record `x` ko record `y` se pehle khada hona hai ya nahi: pehle marks se, phir absent dinon se, phir roll se. Phir array par insertion sort chalao. Agla record `Student` type ke variable mein lo, uske baad aane wale records ko khiskao, aur use khali jagah mein rakho. Har khiskana struct assignment hai, jo har member copy karta hai. 1000 students par lagbhag das lakh steps tak lagte hain. Array wahi badalta hai, isliye caller naya order dekhta hai.

## Code likho

Input padho, `make_merit_list` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2) hai aur extra space O(1) hai.

Aam galti: sort karte waqt sirf marks swap karna; marks ki list sahi dikhti hai par galat roll numbers ke saamne khadi hoti hai.

**Records ko sort karo, unke ek column ko kabhi nahi.**
