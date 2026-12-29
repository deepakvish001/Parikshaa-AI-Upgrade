Remove some nodes from a binary tree and list the roots left. There are `n` racks, rack `1` at the top. Under each rack there is at most one rack on the **left** and one on the **right**, and every rack other than `1` hangs under exactly one rack.

The `k` racks in the list `gone` are removed. A removed rack vanishes with its own links, but the racks under it stay, with everything hanging under them. So the chart may break into several charts. The **top** of a chart is its rack that no longer hangs under any rack.

**Find the tops of all the charts that are left.** List them in the order you meet them when you read the original chart like this: a rack first, then everything on its left, then everything on its right.

Write the function `chartTops(n, left, right, gone)` (in Python and C: `chart_tops`) that returns the tops in that order.
