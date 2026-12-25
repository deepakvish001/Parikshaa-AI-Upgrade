## Samasya

**Test ek-ek karke aise chuno ki chatka tower hamesha mil jaye, aur saare records wale cases me total paisa sabse kam ho.**

```text
Input     Output
3 3       18
5 1 1
2 1 1
2 1 2
2 2 1 2
```

Pehle tower 1 test karne se 7 me se 5 cases turant nipat jaate hain. Pehle towers 1 aur 2 saath test karte, to 6 bhaari cases ko doosra test chahiye hota.

## Samasya samjho

- `w[i]` batata hai ki kitne cases tower `i` par hain; ye daam nahi hai.
- Jo test mumkin towers ko nahi baant-ta, wo kuch nahi batata, sirf paisa leta hai.
- Jawab poora number hai kyunki har case poore daam bharta hai.

> **Note:** Sabse accha pehla test aksar na sabse sasta hota hai, na sabse barabar baantne wala.

## Hal tak pahuncho

### Example 1: chaar tower aur do aadha karne wale test

Towers 1 se 4 ke records 1, 1, 1, 1 hain. Test A me 1 aur 2 hain, daam 3; test B me 1 aur 3, daam 5. Pehle A chalao: 4 cases 3 dete hain, yaani 12. Phir har jode ko B chahiye: dono taraf 2 cases 5 dete hain, 20 aur. Total 32. Pehle B chalane par bhi 20 + 12 = 32.

**Kyun ye example?** Isse dikhta hai ki test ka daam us tak pahunchne wale cases se guna hota hai.

### Brute force

Har test aazmao, phir dono hisse shuru se hal karo. Ek hi set bahut baar hal hota hai.

### Optimal

Ab tak ke nateeje sirf is se matter karte hain ki kaunsa set S abhi mumkin hai, aur sets zyada se zyada 2^16 hain. Agar list T wala test S ko baant-ta hai, to S ka har case uska daam deta hai, yaani `price * weight(S)` judta hai, aur phir `S & T` aur baaki alag chhote sawal hain. Sets badhte kram me bharo. Ek tower wale set ka kharcha 0, aur jise koi test na baante wo namumkin.

## Code likho

Input padho, `cheapestSearch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cracked-ropeway-tower-test-bil-run]]

Time complexity O(2^n · m) hai aur extra space O(2^n) hai.

Aam galti: har test kisi niyam se chunna, jaise sabse sasta ya sabse barabar. Ek step ke liye accha niyam do kharab hisse chhod sakta hai.

**Jab jawab suspects ko kam karte hain, to DP state suspects ka set hota hai.**
