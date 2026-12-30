## Samasya

**Har room ke liye batao ki wo up hai, suspected hai ya down, jabki heartbeats der se, dobara ya galat kram me aa sakti hain.**

```text
Input               Output
12                  rampur up
5 10 2              rampur suspected
rampur              rampur down
beat 4 rampur 4     rampur up
beat 6 rampur 2
ask 8 rampur
ask 9 rampur
beat 15 rampur 13
ask 15 rampur
beat 16 rampur 15
beat 17 rampur 16
beat 18 rampur 17
ask 18 rampur
```

Sabse naya `sent` 4 hai, isliye room 9 par suspected hai aur 14 par girta hai. 15 aur 16 par bheji heartbeats use 17 par wapas laati hain.

## Samasya samjho

- `suspected` halka shabd hai: dhyan se dekho, par doodh abhi mat hatao. Log `down` par kadam uthate hain.
- Down hona ghadi ki ghatna hai. Wo tab bhi hota hai jab us second koi method call na ho.
- Wapas aana up rehne se mushkil hai, taaki dheele taar wala room har minute gaadi na bulaye.

> **Note:** Sabse bade `sent` ki jagah chhota `sent` kabhi nahi leta.

## Hal tak pahuncho

### Example 1: girne ke baad aayi purani heartbeat

`suspect` 2, `down` 5, `back` 1 lo. Sabse naya `sent` 0 hai, isliye room 5 par girta hai. 7 par 4 wali heartbeat pahunchti hai: 4, 5 se bada nahi, isliye kuch nahi badalta. 8 par 7 wali pahunchti hai: wo gini jaati hai, 1 second purani hai, aur room up hai.

**Kyun ye example?** Agar class sirf poochne par dekhti, to 7 par aayi heartbeat us girne ko chhupa deti jo ho chuka tha.

### Brute force

Saari heartbeats rakho aur har sawaal par unhe phir se dekho. 3000 lines par ek jawab ke liye 3000 tak kadam lagte hain.

### Optimal

Har room ka sabse bada `sent` rakho. Dono methods ek hi chhote kadam se shuru karo: chuppi `down` tak pahunch gayi ho to girne ka second likh lo, jo sabse bada `sent` plus `down` hai. Jab tak room down hai, girne ke baad ke `sent` ek set me jama karo; copies set khud hata deta hai. Unme se sabse naye `back` hi kaafi hain.

## Code likho

Ek `Watch` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(back) per call at most hai aur extra space O(rooms × back) hai.

Aam galti: Pahunchne ka samay lena. Office me ye chal jaata hai, kyunki network tez hai. Gaon me network lautne par dus purani heartbeats ek saath aati hain aur band room theek dikhne lagta hai.

**Bhejne wale ko uske likhe samay se parkho, aur chitthi padhne se pehle dekho ki ghadi kya kar chuki hai.**
