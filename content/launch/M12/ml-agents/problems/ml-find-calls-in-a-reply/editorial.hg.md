## Samasya

**Aise reply se har order nikaalo jisme aam baatein bhi hain, aur batao kaunse orders toote hue hain.**

```text
Input                                                                                      Output
2                                                                                          2
"Sure! @search{\"from\":\"Pune\",\"day\":3} I will look. @pay{\"note\":\"use {UPI} }\"}"   search {"day": 3, "from": "Pune"}
"Hold on @book{\"seat\":4 and then @pay{\"to\":7}"                                         pay {"note": "use {UPI} }"}
                                                                                           2
                                                                                           book broken
                                                                                           pay {"to": 7}
```

Note `use {UPI} }` mein teen braces hain, par wo quoted hain, isliye body ek character baad khatam hoti hai. Doosre reply mein `book` kabhi band nahi hota, aur uske peeche ka `pay` phir bhi mil jaata hai.

## Samasya samjho

- Shuruaat `@`, ek naam aur `{` hai, inke beech kuch nahi.
- "Kabhi band nahi hota" aur "band hota hai par JSON nahi" dono toote hue hain, par aage padhna alag jagah se hota hai.
- Band body ke andar jo hai, wo usi body ka hai.

> **Note:** Model aksar order ke beech mein kat jaata hai, isliye toota hua order roz ki baat hai, koi durlabh haadsa nahi.

## Hal tak pahuncho

### Example 1: ek chhota order

`@a{"b":"}"}` padho. Pehla brace ginti ko 1 karta hai. Agla brace quotes ke andar hai, isliye ginti 1 hi rehti hai. Aakhri brace bahar hai: ginti 0 hai aur body wahin khatam.

**Kyun ye example?** Isme do band braces hain, aur sirf doosra asli hai.

### Brute force

Har shuruaat ke liye har band brace aazmao, quoted texts hatao aur braces ki ginti milao. 1000 characters par iska matlab wahi text saikdon baar padhna hai.

### Optimal

Khulne wale brace se ek ginti aur "quotes ke andar" ka flag lekar chalo. Quotes ke andar backslash ek character chhudwata hai aur `"` text khatam karta hai; baaki kuch matter nahi karta. Bahar braces ginti badalte hain. Zero par tukda `json.loads` ko do. Reply pehle khatam ho to order toota hua batao aur brace ke theek baad se phir dhoondho.

## Code likho

Input padho, `find_calls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * s) hai aur extra space O(n) hai.

Aam galti: Pehle `}` par kaat dena. Ye har chhote demo mein chalta hai aur pehle nested ya quoted brace par fail hota hai.

**Braces gino, par sirf tab jab quotes ke bahar ho.**
