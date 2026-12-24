## Samasya

**Sandook kholo, sabse chhota ready number pehle, jab tak koi na khul sake.**

```text
Input       Output
5 5         4
1 1 0 2 1   3 2 1 5
3 2
2 1
1 2
1 4
3 5
```

Sirf sandook 3 need 0 se shuru hota hai. Uski chaabi sandook 2 ko ready karti hai, aur 2 ki chaabi sandook 1 ko. Sandook 1 se sandook 4 ko do me se ek chaabi milti hai, isliye 4 band rehta hai. Sandook 5, jo 3 khulte hi ready tha, sandook 1 ke baad khulta hai.

## Samasya samjho

- `k_v` zaroori chaabiyon ki ginti hai, maujood chaabiyon ki nahi.
- Pair `u v` me `u` khulne par ek chaabi milti hai.
- Circle allowed hai, aur bahar se chaabi aaye to circle bhi khul sakta hai.

> **Note:** Yahan circle ka matlab fail nahi, isliye pehle circle check mat karo.

## Hal tak pahuncho

### Example 1: bahar se toota circle

Needs 0, 1, 1 wale sandook aur pairs `1 2`, `2 3`, `3 2` lo. Sandook 1 free hai aur sandook 2 ko uski ek chaabi deta hai. 2 se sandook 3 ki chaabi milti hai. Wapas 2 wali chaabi extra hai. Order 1 2 3 hai.

**Kyun ye example?** Sandook 2 aur 3 circle banate hain, phir bhi dono khulte hain kyunki sandook 2 ko sirf ek chaabi chahiye.

### Brute force

Har sandook kholne se pehle har sandook ki chaabiyan gino. 100000 sandook par ye arabon steps hain.

### Optimal

`left = k` rakho. `left = 0` wale min-heap me jaate hain. Sabse chhota kholo, phir andar ki har chaabi ke sandook ka `left` ghatao. Use tabhi push karo jab `left` theek 0 ho. Baad ki chaabiyan use negative karti hain aur ignore hoti hain.

## Code likho

Input padho, `openChests` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chests-that-need-some-keys-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: need ko aane wali chaabiyon ki ginti maan lena, ya har extra chaabi par sandook dobara push karna.

**Shuruaati count aur chhodne ka niyam badlo, to Kahn naya sawaal hal kar deta hai.**
