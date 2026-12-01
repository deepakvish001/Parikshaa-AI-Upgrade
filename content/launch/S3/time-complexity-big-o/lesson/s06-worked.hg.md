3 aur programs, har ek C++ aur Java me, jo apne steps khud ginte hain.

**Hal kiya udaharan 3: guna karke badhne wale loops.** n = 10^3, 10^6 aur 10^9 ke liye program ek doubling loop, ek halving loop aur ek square-root loop (`i · i ≤ n`) chalata hai. Doubling aur halving loops 10, 20 aur 30 steps lete hain: n 10^6 guna bada hua, steps sirf 20 badhe. Square-root loop 31, 1000 aur 31622 steps leta hai.

**Hal kiya udaharan 4: 2 alag shapes se n log n.** n = 1024 aur n = 1048576 (yaani 2^10 aur 2^20) ke liye program ginta hai: n ka bahar ka loop jiske andar doubling loop hai, aur multiples wala loop. Pehla theek n · log₂ n deta hai: 10240 aur 20971520. Multiples wala loop 7262 aur 14698342 deta hai, thoda kam, kyunki ye lagbhag n ln n hai aur ln n ≈ 0.69 · log₂ n. Dono O(n log n) hain: n ≈ 10^6 par lagbhag 2 · 10^7 steps, jo 1 second se kaafi kam me chalte hain.

**Hal kiya udaharan 5: exponential aur factorial.** Jo recursion n items me se har ek ke liye "chhodo ya lo" tay karta hai, wo 2^(n + 1) − 1 calls karta hai: n = 10 par 2047 aur n = 20 par 2097151. 1 item badhao aur kaam double. Jo recursion n items ka har kram aazmata hai, wo n! kram tak pahunchta hai: n = 5 par 120, n = 8 par 40320 aur n = 10 par 3628800. n = 13 par ye pehle hi 6 · 10^9 se upar hota, bahut dheema. Inhi ginti ki wajah se n ≤ 20 jaisi constraints ek pakka ishaara hain.
