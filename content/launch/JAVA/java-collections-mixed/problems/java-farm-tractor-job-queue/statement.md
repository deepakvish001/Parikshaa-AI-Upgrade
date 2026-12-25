A farm has one tractor. Farmers post jobs, each with a name and a priority. When the tractor is free it takes the waiting job with the **highest priority**; among equal priorities, the job that was **added first**.

**Write the class `Dispatcher`** with these methods:

- `boolean add(String name, int priority)` adds a waiting job. It returns `false` if a job of that name is already waiting.
- `boolean cancel(String name)` removes a waiting job. It returns `false` if none is waiting.
- `boolean change(String name, int priority)` gives a waiting job a new priority. It **keeps its place** in the order of adding. It returns `false` if none is waiting.
- `String run()` takes the next job, records it as done and returns its name, or returns `null` if nothing waits.
- `List<String> done()` returns the names of done jobs in order. The program calls it **once**, at the start; the list must show later jobs and refuse changes.

A name may be added again after its job is done or cancelled.
