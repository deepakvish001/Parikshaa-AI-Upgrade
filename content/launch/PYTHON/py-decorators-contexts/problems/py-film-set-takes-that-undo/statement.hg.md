Aisa context manager likho jo block fail hone par `dict` ke saare badlaav undo kar de. Takes nested ho sakte hain.

`props` ek `dict` hai: har prop box ke naam par items ki list hai.

**Class `Take` likho, jo `with Take(props, name, soft, log):` ki tarah chale.**

- Agar block normal khatam ho, to badlaav rehte hain. `log` me `keep <name>` jodo.
- Agar exception block se bahar nikle, to `props` ko bilkul waisa karo jaisa block shuru hote waqt tha: wahi boxes, wahi items usi order me. `undo <name>` jodo.
- **Usi** `dict` object ko badlo; program wahi use karta rehta hai.
- `soft` take phir exception nigal leta hai, to bahar wala take chalta rehta hai. Hard take (`soft` False) use bahar jaane deta hai.
- Bahar wale take ko undo karne par andar ke khatam takes ka rakha hua bhi undo hota hai.

Program steps chalata hai: box me item daalna, poora box hatana, box dekhna, ya `cut` chillana (exception raise). Agar exception har take se bahar nikal jaaye, to wo `lost` print karta hai aur saare takes ke bahar wale agle step se aage badhta hai.
