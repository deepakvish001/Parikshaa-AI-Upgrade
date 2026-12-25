A research institute has `n` rooms. Room `1` is at the gate. From every other room `i` there is exactly one corridor towards the gate, and it leads to room `p[i]`, with `p[i] < i`. So from each room there is one way to the gate.

In room `i` there is a cupboard with `s[i]` jars of solvent, and `d[i]` chemists work there. In the evening every chemist walks from their own room to the gate and wants to take **one** jar. A chemist can take it from any room on the way, including their own room and room `1`. The chemists agree beforehand who takes a jar where, so that as few of them as possible go without a jar.

The institute wants to buy more jars. It looks at `q` plans. In plan `t`, **every** cupboard gets `t` more jars than it has now. The plans are separate from each other.

**For each plan, find the smallest number of chemists who go without a jar.**

Write the function `withoutJar(parent, jars, chemists, plans)` (in Python and C: `without_jar`) that returns the answers in the order of the plans.
