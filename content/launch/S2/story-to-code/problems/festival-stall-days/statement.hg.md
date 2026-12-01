Asha Jaipur ke Diwali mela me `n` din tak chaat ka stall lagati hai. Har shaam wo apni notebook me do numbers likhti hai: us din ka **cost** (stall ka kiraya, tel, aaloo, helper ki mazdoori) aur usne kitna **kamaya**. Ek din ka **profit** `earned − cost` hai. Dheeme din profit **negative** hota hai, aur jis din sirf kharcha nikle us din wo **theek 0** hota hai.

Mela khatam hone par uska bhai teen sawaal poochhta hai:

- Saare `n` dinon ka **total profit kya hai**? Ye negative bhi ho sakta hai.
- **Sabse achha din kaunsa tha**: sabse bade profit wala din? Agar kai dinon ka profit sabse bada aur barabar ho, to unme se **pehla** batao. Din 1 se gine jaate hain.
- **Profit dinon ki sabse lambi run kitni hai**: **lagatar** sabse zyada kitne din profit **0 se bada** raha? Profit 0 wala din profit day nahi hai, isliye wo run tod deta hai. Agar kisi din profit nahi hua, to jawab 0 hai.

Isse chaar functions se likho:

- `buildProfit(cost, earn)` naya array lautata hai: box `i` me din `i` ka profit;
- `totalProfit(profit)` total lautata hai;
- `bestDayIndex(profit)` sabse achhe din ka **index** lautata hai (tie par pehla);
- `longestRun(profit)` profit dinon ki sabse lambi run ki lambai lautata hai.

Inke aas-paas ka program input padhta hai aur total, sabse achhe din ka number (`index + 1`) aur sabse lambi run ek line par print karta hai. Cost aur earnings 10^9 tak jaate hain, isliye total ke liye 64-bit integer chahiye.
