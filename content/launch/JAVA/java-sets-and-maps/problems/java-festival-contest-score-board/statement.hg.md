College ke utsav mein din bhar games chalte hain, aur ek bada board scores dikhata hai. Ek jaise score wale players mein jo us score par **pehle pahuncha** wo aage hota hai.

**Class `Board` likho** jisme ye methods hon:

- `void add(String name, int points)`: player ke total mein `points` jodte hain (ye negative bhi ho sakte hain). Naya naam total 0 se shuru hota hai aur board par aa jaata hai. Board par pehle se maujood player ke liye `points` 0 ho to kuch nahi badalta, order bhi nahi.
- `void remove(String name)`: player chala jaata hai. Anjaan naam ignore karo.
- `String top()`: board ke sabse bade score ke liye `"score count first"`: wo score, kitne players ke paas hai, aur unme pehla kaun hai. Board khaali ho to `"none"`.
- `String above(String name)`: is player se **strictly bada** sabse paas wala score dekho, aur `"first score"` return karo. Koi bada score na ho ya naam board par na ho to `"none"`.
