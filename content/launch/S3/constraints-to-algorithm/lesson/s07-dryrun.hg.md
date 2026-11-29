Chalo constraint table ko 1 value, n = 2 · 10^5, ke liye chal kar dekhte hain. Program rows ko sabse chhoti limit se upar ki taraf check karta hai. Pehli row jiski limit kam se kam n ho, wo sabse dheemi complexity deti hai jo phir bhi fit ho. Har frame 1 check aur ab tak chhapi lines dikhata hai.

n 11, 25, 500 aur 5000 se bada hai, to pehle 4 checks "no" kehte hain. `row = 4` par, jo 10^6 wali row hai, 200000 ≤ 1000000, to jawab O(n log n) hai. Loop wahin `break` se ruk jaata hai. Uske baad ki rows check karne ka koi fayda nahi, kyunki wo sirf tez algorithms ki ijaazat deti hain.

Dimaag me karke dekho. n = 18 par `row = 1` jawab deti hai: O(2^n). n = 10^12 par `row = 6` jawab deti hai: O(log n) ya O(1).
