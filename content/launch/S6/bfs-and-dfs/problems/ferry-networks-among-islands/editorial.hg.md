## Samasya

**Ginna hai ki ferries se jude islands ke kitne group bante hain.**

```text
Input   Output
6 4     3
1 2
2 3
4 5
3 1
```

Island 1, 2 aur 3 ek doosre tak pahunchte hain. Island 4 aur 5 ke beech ek ferry hai. Island 6 par koi ferry nahi. Yaani 3 networks.

## Samasya samjho

- Ferry dono taraf chalti hai, isliye use dono islands par rakho.
- Bina ferry wala island bhi ek network gina jaata hai.
- Do islands ke beech doosra raasta naya network nahi banata.

> **Note:** Network ka matlab pahunchna hai, seedhi ferry nahi. Island 1 aur 3 sirf island 2 ke through bhi ek network me ho sakte hain.

## Hal tak pahuncho

### Example 1: do chhoti chains

5 islands lo, ferries 1-4 aur 2-3. Island 1 unmarked hai: count 1, 1 aur 4 mark. Island 2 unmarked hai: count 2, 2 aur 3 mark. Island 3 aur 4 mark hain. Island 5 unmarked hai: count 3.

**Kyun ye example?** Isse dikhta hai ki ek network ke islands ke number paas paas hona zaroori nahi, aur akela island bhi gina jaata hai.

### Brute force

Har island ko apna number do aur har ferry par chhota number copy karo jab tak kuch badle. Lambi chain me 60000 ferries ke 60000 rounds lag sakte hain, bahut slow.

### Optimal

Har island ka ek mark rakho. Island 1 se n tak chalo. Jo unmarked mile, uske liye 1 jodo aur stack se explore karo: ek island nikalo, aur har unmarked neighbour ko mark karke push karo. Har island ek baar push hota hai aur har ferry do baar dekhi jaati hai.

## Code likho

Input padho, `countNetworks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ferry-networks-among-islands-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: island ko tab mark karna jab wo stack se nikle. Tab wahi island kai baar stack me aa sakta hai.

**Ek search ek poora group dhoondh leti hai, to jitni searches shuru ki utne group.**
