Sort ke andar comparator kya karta hai ye dekhne ke liye hum 5 records par apna **insertion sort** chalate hain, jahan `before(a, b)` ka matlab hai "a ka score zyada hai". Har record baari-baari `key` ki tarah nikala jaata hai aur har us record ke paar baayein khiskaaya jaata hai jisse use pehle aana hai. Program har comparison aur har insert ke baad array print karta hai.

| Record | asha | ben | chen | dev | ela |
|---|---|---|---|---|---|
| Score | 70 | 85 | 70 | 90 | 85 |

chen same 70 wali asha se milti hai: `before` false kehta hai, to chen uske peeche ruk jaati hai. ela same 85 wale ben se milti hai aur uske peeche ruk jaati hai. Kyunki barabari kabhi record ko nahi khiskaati, ye insertion sort **stable** hai: asha chen se aage rehti hai aur ben ela se aage, jaise input me.

Sort 5 records ke liye 8 comparisons karta hai. Insertion sort worst case me O(n²) hai, isliye libraries ise sirf chhote hisson ke liye use karti hain.
