## Problem

**Make many finished reports from one builder, so that no later call can change any of them.**

```text
Input               Output
7                   select name, marks from exam where city = pune order by marks limit 5
column a name
limit a 5
order a marks
where a city pune
column a marks
build a toppers
show toppers
```

The builder stores each part in its own place. `text()` alone knows the order of the words, so mixed steps still give a well-formed query.

## Understand The Problem

- The builder may change, the report may not. That is why they are two classes.
- A list has two borders to cross: into the report, and out to a caller.
- `build()` is the only place that sees all parts, so the rule about limit and order belongs there.

> **Note:** `toBuilder()` is how an unchangeable object is "changed": you make another one.

## Coming Up With The Solution

### Example 1: two class lists

A builder on fees chooses roll and builds report one. Then it chooses city and builds report two. Report one still says `select roll from fees`, report two says `select roll, city from fees`.

**Why this example?** The first report was made before city came, and it must stay in that moment.

### Brute force

Pass the lists of the builder straight to the report. The first test passes. As soon as the builder goes on, every older report shows the new columns as well.

### Optimal

The constructor of `ReportQuery` copies both lists, and `columns()` returns a copy. Order and limit are single values and need none. `toBuilder()` repeats the public steps on a new builder, so it shares nothing. After that no order of calls can disturb a finished report.

```text
                 build(): copies the parts
  QueryBuilder ---------------------------> ReportQuery
  (changes)    <--------------------------- (never changes)
  column, where     toBuilder(): a new      text()
  orderBy, limit    builder with copies     columns() -> a copy
      |
      +--> refused: a limit without an order
```

## Writing The Solution

Make one `QueryBuilder`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p) for a call and the extra space is O(p) for a report.

Common mistake: Copying only once. Many copy the lists in `build()` and then hand the inner list out of `columns()`, which lets any caller write into the report.

**A finished object shares its lists with nobody.**
