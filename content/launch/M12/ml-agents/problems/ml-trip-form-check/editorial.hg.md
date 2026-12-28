## Samasya

**Bhare hue form ke har box ka pehla fault batao, aur har wo naam jo form nahi jaanta.**

```text
Input                                                                                                                                                                                                                                                     Output
2                                                                                                                                                                                                                                                         3
[{"name":"train","type":"int","must":true,"low":10000,"high":99999,"words":null},{"name":"class","type":"text","must":true,"low":null,"high":null,"words":["sleeper","chair"]},{"name":"seats","type":"int","must":true,"low":1,"high":6,"words":null}]   train missing
{"seats":6,"class":"Sleeper","coach":"B2"}                                                                                                                                                                                                                class word
[{"name":"tatkal","type":"flag","must":true,"low":null,"high":null,"words":null},{"name":"fare","type":"number","must":false,"low":0,"high":null,"words":null}]                                                                                           coach unknown
{"tatkal":false}                                                                                                                                                                                                                                          0
```

`train` gayab hai, `Sleeper` apne capital letter ki wajah se list wala word nahi hai, aur `coach` form mein nahi hai. Doosra form sahi hai: `false` ek jawab hai, aur `fare` bharna zaroori nahi.

## Samasya samjho

- Gayab hona aur khaali cheez se bhara hona alag baatein hain.
- Ek box sirf ek fault batata hai, isliye number box ka text kabhi limits se nahi milaya jaata.
- Limits khud allowed hain.

> **Note:** Ye list model ko wapas jaati hai, jo bataye gaye boxes theek kar sakta hai. Isliye fault ke words tay aur chhote hain.

## Hal tak pahuncho

### Example 1: hotel ka form

Box `nights` 1 se 14 tak ka `int` hai. Value 14 theek hai aur 15 `range` fault hai. Value `True` `type` fault hai, chahe Python kahe ki `True` 1 aur 14 ke beech hai.

**Kyun ye example?** Ek hi box teen alag anjaam dekhta hai, aur values lagbhag ek jaisi dikhti hain.

### Brute force

Har box ke liye poora call dhoondho, aur har naam ke liye poora form. 200 boxes aur 400 naam par ye chal jaata hai, par wahi khoj baar baar hoti hai.

### Optimal

Form par kram se chalo. Naam ko dictionary mein dekho; gayab ho to tabhi batao jab box bharna zaroori ho. Phir exact type jaancho, aur uske baad hi limits ya words ki list. Pehle fault par box chhod do. Ant mein call par chalo aur wo naam batao jo form ke naamon ke set mein nahi hain.

## Code likho

Input padho, `check_form` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b + c) hai aur extra space O(b + c) hai.

Aam galti: "missing" ke liye `if not call.get(name)` likhna. Isse 0, `False` aur khaali text phenk diye jaate hain, jo asli jawab hain.

**Pehle poocho hai ya nahi, phir kya hai, aur tab hi ki theek hai ya nahi.**
