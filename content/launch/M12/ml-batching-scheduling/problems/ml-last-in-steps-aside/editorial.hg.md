## Samasya

**Us server ko follow karo jo agla step fit na hone par sabse baad wali request ko bahar karta hai, aur gino ki sab kab khatam hue aur kya dobara padha gaya.**

```text
Input   Output
2       5 6
2 10    1 5
0 2 5   5
0 3 3   0 0
1 5
4 1 1
```

Do requests step 2 ke baad 10 mein se 9 jagah leti hain. Doosri nikalti hai, pehli ka wait karti hai aur step 6 mein 5 tokens dobara padhne ke saath lautti hai.

## Samasya samjho

- Jagah aane wale step ke liye dekhi jaati hai, har ek ka ek token aur.
- Likha hua text bachta hai; sirf memory ke notes jaate hain.
- Jo bahar gayi wo bilkul aage wait karti hai, isliye uski baari bani rehti hai.

> **Note:** Bahut saare tokens dobara padhna, unhe ek ek karke likhne se kaafi tez hai. Isliye servers logon ko darwaze par rokne se behtar ise maante hain.

## Hal tak pahuncho

### Example 1: teen requests, limit 7

Sab 1 token laati hain aur 3 likhne hain. Step 1 mein 6 jagah lagti hai. Step 2 ko 9 chahiye, isliye teesri bahar aur do ke paas 6. Step 3 ko 8 chahiye, isliye doosri bhi bahar. Pehli step 3 mein khatam hoti hai, aur step 4 mein dono lautti hain.

**Kyun ye example?** Isse dikhta hai ki baad mein bahar hui request, pehle bahar hui se aage khadi hoti hai.

### Brute force

Har step chalao. 100,000 tokens ke 2,000 answers ke saath ye 200 million tokens hain.

### Optimal

Do events ke beech sirf andar walon ka size badalta hai. Teen mein se sabse paas wala lo: sabse kam bache tokens, khaali jagah ko andar walon ki ginti se divide karke, aur agli arrival. Time aur saare counters utne steps aage badhao, phir bahar aur andar wale hisse dobara karo.

## Code likho

Input padho, `serve` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(events · requests inside) hai aur extra space O(n) hai.

Aam galti: Sirf abhi li hui jagah dekhna. Step ko khud har request ke liye ek jagah aur chahiye, isliye memory uske beech mein bhar jaati hai.

**Sabse baad wali ko hatao, uska text rakho, aur uski baari sabse pehle lautao.**
