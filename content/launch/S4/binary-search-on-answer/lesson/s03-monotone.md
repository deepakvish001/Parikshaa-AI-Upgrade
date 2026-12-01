Binary search is allowed only if the answers really run F...F T...T (or T...T F...F). If they jump around, the search throws away a part that holds the answer, and it returns a wrong number with no warning. So before you write any code, say in 1 or 2 plain sentences **why** the check is monotone.

For "the smallest x" the sentence has this form: **"If x works, then x + 1 works too, because the same plan still works."** Look for that plan.

- **Scooter.** If range R reaches town with 2 stops, range R + 1 can use the very same 2 stops: every leg it drove before is still within reach. So ok(R) true gives ok(R + 1) true.
- **Water tanks.** If every house is within d metres of a tank, the same tanks keep every house within d + 1 metres.
- **Packing into vans** in a fixed order. If capacity c ships everything in m vans, capacity c + 1 can load the vans exactly the same way.

For "the largest x" the sentence is the mirror: **"If x works, then x - 1 works too."**

- **Tea stalls.** If you can close k stalls so that every gap is at least d, the same closing plan has every gap at least d - 1.

That is often all the proof you need: 1 plan that works for x also works for the easier value. Then the F's and the T's cannot mix, and there is exactly 1 place where they meet.

**When it is not monotone.** Some questions sound alike but fail this test:

- "Is the **fewest** number of stops with range R **exactly** 2?" It is true from R = 125, and false again from R = 160 on, because then 1 stop is enough. Ask "at most 2" instead.
- "Is the total of x **divisible** by 7?" There is no order in such a property at all.
- "Is the best value at x?" for a function that goes up and then down. That is a peak search, from the last chapter, not a search on the answer.

> **Note:** A quick test is to print `ok(x)` for every x in a small range, as worked example 1 does next to its answer. A row such as `F F T F T T` means your question, or your check, is wrong. Fix it before you search.
