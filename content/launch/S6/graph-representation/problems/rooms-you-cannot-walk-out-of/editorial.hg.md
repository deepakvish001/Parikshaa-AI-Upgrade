## Samasya

**Wo rooms batao jinme corridor aata hai par bahar koi nahi jaata.**

```text
Input   Output
6 4     2
1 2     4 5
2 4
3 5
1 4
```

Corridors rooms 2, 4, 5 aur 4 ke andar jaate hain. Rooms 1, 2 aur 3 se corridors shuru hote hain. To rooms 4 aur 5 me andar ka raasta hai, bahar ka nahi.

## Samasya samjho

- `u v` one-way hai: `u` se bahar aur `v` ke andar.
- Jis room me koi corridor hi nahi, wo trap nahi.
- Pehle ginti print hoti hai, phir rooms.

> **Note:** Node me aane wali edges ki ginti in-degree hai. Bahar jaane wali ginti out-degree hai.

## Hal tak pahuncho

### Example 1: ek kaanta jisme ek wapsi hai

4 rooms aur corridors 2-1, 2-3 aur 3-2 lo. Room 2 ke do raaste bahar aur ek andar hai. Room 3 ka ek andar aur ek bahar. Room 1 ka ek andar, bahar koi nahi. Room 4 me kuch nahi. Sirf room 1 trap hai.

**Kyun ye example?** Isme ek trap hai, ek bina corridor wala room, aur do rooms jo dono taraf jude hain.

### Brute force

Har room ke liye saare corridors me ek andar aane wala aur ek bahar jaane wala dhoondho. 70000 rooms aur 70000 corridors par ye karib 5 * 10^9 checks hain.

### Optimal

Har room ke do counters rakho. Har corridor ek baar padho: `out[u]` me 1 aur `into[v]` me 1 jodo. Phir rooms ko kram se dekho aur `into > 0` aur `out == 0` wale rakho. Kram se dekhne par jawab sorted rehta hai.

## Code likho

Input padho, `trapRooms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rooms-you-cannot-walk-out-of-run]]

Time complexity O(n + m) hai aur extra space O(n) hai.

Aam galti: har bina bahar ke raaste wale room ko lena, jisse khaali rooms bhi aa jaate hain.

**Directed graph me in-degree aur out-degree alag rakho.**
